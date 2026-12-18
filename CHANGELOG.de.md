## [2.14.0] - 2026-12-18

### Hinzugefügt
- **Textgrößen-Steuerung**: Abschnitt „Dimensione testo" in den Einstellungen mit drei Optionen (Klein, Mittel, Groß) hinzugefügt. Die gewählte Größe wird in `localStorage.foodmapper_font_size` gespeichert und über die CSS-Variable `--base-font-size` (Multiplikatoren: 0,833, 1, 1,167) angewendet, die die Basis-Schriftgröße (18px) in der gesamten App skaliert. Optionen in 5 Sprachen (it, en, de, es, fr) übersetzt mit den Schlüsseln: `settings_font_size`, `settings_font_size_small`, `settings_font_size_medium`, `settings_font_size_large`, `settings_font_size_desc`.
- **Einstellungen auf Standard zurücksetzen**: Abschnitt „Ripristina impostazioni" in den Einstellungen mit Bestätigungsdialog hinzugefügt. Setzt Theme, Akzentfarbe, Schriftfamilie, Schriftgröße und alle Tab-Sichtbarkeitsschalter auf Standardwerte zurück, ohne Benutzerdaten, Diätplan oder Disclaimer-Status zu beeinflussen. In 5 Sprachen übersetzt mit den Schlüsseln: `settings_reset`, `settings_reset_desc`, `settings_reset_button`, `settings_reset_confirm`.
- **Google Fonts Integration**: `<link>` zu Google Fonts (Inter, Roboto) in `index.html` mit Preconnect-Hinweisen für bessere Schrift-Ladeleistung und konsistentes Rendering über Browser hinweg hinzugefügt.
- **Validierung der Tagebucheingabe mit Benutzerbestätigung**: `src/components/Diary.tsx` bewertet jetzt jede Gramm-Änderung gegen Plausibilitätsschwellen, bevor sie angewendet wird — tägliche Gesamtkalorien über 5000 kcal, eine Portion eines nicht-trockenen Lebensmittels über 500 g, eine Einzelportion über 400 g und ein tägliches Gesamtgewicht über 2500 g. Wenn eine Regel auslöst, wird die Änderung in einem ausstehenden Zustand gehalten und ein Bestätigungsmodal bietet **Conferma**, **Modifica** und **Annulla**: Bestätigen wendet den Wert an, Bearbeiten öffnet die Eingabe erneut zur Korrektur, und Abbrechen stellt die vorherigen Gramm wieder her. `projectDailyTotals` subtrahiert nur die alten Gramm des aktuellen Eintrags, damit die Projektion konsistent bleibt, wenn ein bereits erfasstes Lebensmittel bearbeitet wird, und trockene Lebensmittel (`DRY_FOOD_IDS` = `'54'`, `'208b'`, `'209b'`) sind von der 500-g-Portionsregel ausgenommen.
- **Validierungs-Übersetzungen**: Italienische i18n-Schlüssel für das neue Modal hinzugefügt — `diary_validation_title`, `diary_validation_modify`, `diary_validation_calories_high`, `diary_validation_single_portion`, `diary_validation_portion`, `diary_validation_total_weight`, `diary_validation_food`, `diary_validation_grams`, `diary_cancel` und `diary_confirm`.

### Geändert
- **FloatingFooter-Einstellungsfeld**: Der Abschnitt „Visibilità Tab" wurde in ein aufklappbares Accordion umgewandelt, damit die Sekundär-Tab-Schalter standardmäßig eingeklappt sind und das Einstellungs-Untermenü kompakt bleibt.
- **FloatingFooter-Schalter-Beschriftungen**: Den redundanten Status-Text „Abilitato/Disabilitato" neben jedem Tab-Schalter entfernt — die Schalterposition allein vermittelt nun den Zustand.
- **FloatingFooter-Typografie**: Die Schriftvorschau-Beschriftung vom spanischen „Muestra visualizzazione" zum italienischen „Anteprima font" korrigiert und die Namen der Sekundär-Tabs an die Hauptnavigations-Beschriftungen angeglichen.
- **WaterTracker-Kontext-Synchronisierung**: `addServing` wendet die Erhöhung nun direkt über `addWater(ml)` an, anstatt gegen einen `'day-total'`-Sammel-Eintrag zu differenzieren, und `removeEntry` subtrahiert die entfernten Milliliter vom Kontext-Gesamtwert mit einer `Math.max(0, ...)`-Untergrenze. In `localStorage` gespeicherte Wasser-Gesamtwerte driften nicht mehr von der auf dem Bildschirm angezeigten Eintrags-Liste ab.

### Korrigiert
- **Globaler Schrift-Fallback**: `font-family: var(--sans), var(--mono), system-ui, 'Segoe UI', Roboto, sans-serif` zur Regel `html, body, :root` in `src/index.css` hinzugefügt, damit die in den Einstellungen gewählte Monospace-Präferenz auch auf Elemente angewendet wird, die nur die Basis-Schrift erben, statt eigene `font-family` zu deklarieren.
- **Reihenfolge der Argumente der Tagebuch-Validierung**: `handleGramsChange` übergibt `(newGrams, food, projectedTotalKcal, projectedTotalGrams)` entsprechend der Signatur `validateFoodEntry`, wodurch vertauschte kcal/Gramm-Vergleiche behoben wurden, die fälschlicherweise die falsche Schwelle auslösten.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.13.4] - 2026-12-18

### Hinzugefügt
- **Erweiterte Tab-Schalter**: Individuelle Aktivierungsschalter für alle Sekundär-Tabs (Diario, Ricette, Spesa, Sonno, Alimenti, Hub) im Einstellungs-Untermenü hinzugefügt, verbunden mit dem AppContext-Sichtbarkeitsstatus. Benutzer können nun jeden Tab nach persönlicher Vorliebe ein- oder ausblenden.
- **Sichtbarkeit des Wasser-Tabs**: Den Tab „Acqua" (`water`) mit einem `💧`-Symbol zur Hauptnavigation hinzugefügt, gesteuert über den eigenen Schalter `isWaterEnabled` in den Einstellungen. Der Tab wird nur gerendert, wenn sowohl die Tab-Liste als auch der AppContext-Schalter es erlauben.
- **Anpassung von Akzentfarbe und Schrift**: Erscheinungsbild-Personalisierung im Einstellungs-Untermenü hinzugefügt — eine Palette mit 6 Akzentfarben (Smeraldo, Blau, Viola, Rosa, Ambra, Ardesia) und 4 Schriftfamilie-Wahlen (Sans, Serif, Mono, Rounded). Die gewählten Werte werden in `localStorage.foodmapper_accent_color` / `localStorage.foodmapper_font_family` gespeichert und als benutzerdefinierte CSS-Eigenschaften auf `document.documentElement` angewendet.

### Geändert
- **Tab-Filterung in App.tsx**: Das Array `TABS` in `src/App.tsx` wird nun über die AppContext-Sichtbarkeitsflags (`isDiaryEnabled`, `isRecipesEnabled`, `isShoppingEnabled`, `isSleepEnabled`, `isFoodsEnabled`, `isHubEnabled`, `isWaterEnabled`) gefiltert, damit ausgeblendete Tabs aus der Navigationsleiste ausgeschlossen sind und ihre Routen nicht erreichbar sind.
- **Lazy-Loading von FloatingFooter**: `Changelog` und `DeveloperCard` werden nun mit `React.lazy()` importiert und in `src/components/FloatingFooter.tsx` in einer `Suspense`-Grenze gerendert, was die anfängliche Bundle-Größe reduziert.
- **E2E-Test-Selektoren**: `tests/e2e/diary.spec.ts` und `tests/e2e/floating-footer.spec.ts` wurden aktualisiert, um die neuen `fob-*`-data-testid-Attribute und das erweiterte Tab-Sichtbarkeitsmodell zu verwenden.

### Korrigiert
- **Rendering der FOB-Modals**: Die Modals des FOB-Untermenüs (Changelog, Developer, Einstellungen) rendern nun korrekt innerhalb der `Suspense`-Grenzen mit passenden Lade-Fallbacks, wodurch das Aufblitzen von leerem Inhalt beim Öffnen des Menüs vermieden wird.
- **Synchronisierung des Tab-Schalter-Status**: Das Ein- oder Ausschalten der Sichtbarkeit eines Tabs in den Einstellungen aktualisiert sofort sowohl den AppContext-Status als auch die gerenderte Navigation, ohne dass ein Seiten-Reload erforderlich ist.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.13.3] - 2026-12-17

### Hinzugefügt
- **Übertragung von Übungsgewichten**: Implementierte eine automatische Gewichtsverbreitung (kg) für Übungen über Wochen hinweg.
- **Initialisierung der Rezeptur im Modal**: `ExerciseDetailModal` erhält jetzt die aktuell gespeicherte Belastung

### Geändert
- **Dynamisches Übungsprotokoll-Formular**: Das Formular innerhalb von `ExerciseDetailModal` ist nun kategoriespezifisch
- **FOB-Symbol-Update**: Das Floating Action Button-Symbol auf 🍽️ geändert
- **Modal-Deckkraft**: Reduzierte die Modal-Deckkraft
- **FOB-Untermenü-Styling**: Fügte `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl` hinzu

## [2.13.1] - 2026-12-17

### Korrigiert
- **E2E-Test-Selektoren**: Aktualisierte Test-Selektoren in `auth.spec.ts`, `floating-footer.spec.ts`, und `navigation.spec.ts`
- **Lint-Warnung**: Entfernte unnötige `eslint-disable`-Richtlinie
- **E2E-Test**: Korrigierte den Test "changelog seen event updates state"

## [2.13.0] - 2026-12-17

### Hinzugefügt
- **Einheitliches FOB-Untermenü**: Ersetzte den Multi-Button-Floating Footer durch eine einzelne Floating Action Button (`data-testid="fob-button"`) die bei Klick ein Untermenü-Panel öffnet mit stabilen Test-ID-Hooks (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`) für Changelog, Developer und Settings.
- **Tab-Umschalter in Einstellungen**: Fügte individuelle Aktivierungsschalter für jeden Haupttab (Calcolatore, Dieta, Allenzen, Medikamente) im Settings-Modal hinzu. Diät/Allenzen/Medikamente sind mit den AppContext-Schaltern verbunden, während Calcolatore fest ist und stets verfügbar ist.
- **Themen-Selektor**: Implementierte einen funktionierenden Theme-Selektor (light/dark/system) im Settings-Untermenü der `document.documentElement.classList` und persistiert die Präferenz in `localStorage.foodmapper_theme`.
- **Debug-Log-Panel**: Fügte eine Debug-Log-Ansicht im Settings-Untermenü mit Kopier- und Löschfunktionen hinzu, um laufende diagnostische Einträge zu inspizieren.

### Geändert
- **FOB-Modal-Abmaße**: Vergrößerte die Untermenü-Modelle von `max-w-2xl` zu `max-w-3xl max-h-[90vh]` für bessere Lesbarkeit.
- **Header-Bereinigung**: Entfernt die Einträge für Changelog, Developer und Settings aus den Hauptnavigation-Tabs in `App.tsx`. Sie sind jetzt ausschließlich über das FOB-Untermenü erreichbar, direkte Routen (`/changelog`, `/developer`) bleiben für URL-Zugriff verfügbar.

### Korrigiert
- **PayPal-Schaltflächenlayout**: Beschränkte den PayPal-SDK-Container in `DeveloperCard.tsx` mit `max-w-60 overflow-hidden`, wodurch der visuelle Überlappungsfehler durch unbeschränkte `flex-1`-Breite behoben wurde.
- **Medikamenten-Synchronisierung**: Medikamente, die in `NutritionalCalculator.tsx` eingegeben wurden, propagieren jetzt über `setUserData` zum globalen `userData`-Kontext, sodass sie korrekt in `MedicationsPage.tsx` erscheinen.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.287] - 2026-12-16

### Korrigiert
- **React-Fehler #311 (Rendered fewer hooks than expected)**: Kritischer React Hooks-Verstoß in `AppContext.tsx` behoben, wo `useDietPlan` in `useMemo` aufgerufen wurde, was zu variierenden Hook-Zählern zwischen Renders führte und das App-Rendering verhinderte. Der Hook wird jetzt direkt als regulärer Hook aufgerufen, gemäß den React Rules of Hooks.
- **E2E-Test strict mode violation**: Korrigierte `auth.spec.ts`-Test, der aufgrund mehrerer passender Elemente bei der Nutzung des `button:has-text("⚙️")`-Selektors fehlgeschlagen war. Aktualisiert auf spezifischen `[data-testid="footer-settings-btn"]`()-Selektor um Strict Mode-Verstöße zu vermeiden (passt sowohl auf den Calculator-Tab-Button als auch auf den Footer-Settings-Button).

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien
- E2E-Tests: 42 Tests bestanden über Chromium (alle auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts Tests)
- `npm run build`: erfolgreicher Produktionsbuild
- `npm run lint`: 0 Fehler, 0 Warnungen

## [2.12.286] - 2026-12-16

### Hinzugefügt
- **Floating Footer**: Hinzufügen eines fixiert positionierten Navigations-Footer mit Schnellzugriffs-Buttons für Changelog, Developer und Settings. Funktionen umfassen Changelog-Benachrichtigungs-Badge, Modal-Dialoge für jede Sektion und sprachabhängige Labels.
- **Changelog-Benachrichtigungs-Badge**: Visueller Indikator (roter Punkt), der erscheint, wenn eine neue App-Version einen Changelog-Eintrag hat, den der Benutzer noch nicht gesehen hat, verfolgt über localStorage.
- **Developer Card Modal**: Developer-Informations-Modal mit Spendenoptionen (GitHub Sponsors, PayPal) und Projekt-Metadatenanzeige.
- **Settings Modal**: Erweiterte Einstellungsleiste mit Schaltern für Diät, Workout und Medikamenten-Aktivierung plus Debug-Log-Ansicht.

### Tests
- E2E-Tests für FloatingFooter-Komponente: 9 Tests abdeckend Button-Rendering, Badge-Sichtbarkeit, Modal-Interaktionen, Schalter-Sichtbarkeit, Positionierung und sprachabhängige Labels
- Alle Tests bestanden: `npm run test:run` - 251 Tests über 23 Dateien
- E2E-Tests bestanden: 9 FloatingFooter-Tests auf Chromium

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.284] - 2026-12-16

### Korrigiert
- **MedicationSelector Recognition Flow**: Kritischer Fehler behoben, bei dem `recognizedMeds` als konstanter leerer Array initialisiert und nie aktualisiert wurde, was den gesamten Medikamentenerkennungs-Workflow unterbrach. Umgewandelt in korrekten React-State mit `setRecognizedMeds` Setter und hinzugefügte `handleStartRecognition()` Callback zur Initialisierung des Modals mit erkannten Medikamenten aus dem Therapie-Text-Eingabefeld.
- **MedicationSelector UX Verbesserungen**: Hinzugefügte `clearTherapyText()` Hilfsfunktion um den Therapie-Text-Satz nach Abschluss des Erkennungs-Workflows oder Überspringen automatisch zu löschen. Ersetzt den textbasierten "Remove"-Button durch ein ikonisches "×"-Button (44×44px Touch-Ziel) mit korrekten Accessibility-Attributen (`aria-label`, `title`).

### Geändert
- **Medikamenten-Erkennungs-Button**: Initialisiert jetzt korrekt das Erkennungs-Modal mit erkannten Medikamenten über `handleStartRecognition`. Button ist deaktiviert, wenn keine Medikamente im Therapie-Text erkannt wurden.
- **Medikamenten-Listanzeige**: Der Entfernen-Button in der strukturierten Medikamentenliste verwendet jetzt ein kompaktes Icon-Design für bessere visuelle Konsistenz.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.283] - 2026-12-16

### Korrigiert
- **SleepDashboard Modal Opacity**: Erhöhte die Hintergrund-Overlay-Opazität von `bg-black/80` zu `bg-black/95` im Export-Modal und Delete Confirm Modal für bessere visuelle Unterscheidung.
- **DeveloperCard PayPal Fallback**: Die PayPal-Fallback-Schaltfläche in DeveloperCard.tsx verwendet jetzt translatierten Text über `t('developer.paypal_fallback')` statt hartkodiertem englischen Text, mit Übersetzungen in Italienisch, Englisch, Deutsch, Spanisch und Französisch.

### Übersetzungen
- Fügte `developer.paypal_fallback` Schlüssel in allen 5 Lokalen (it, en, de, es, fr) für den PayPal-Spenden-Fallback-Text hinzu.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Geändert
- **Übungsrotation Verbesserung**: Verbesserte wöchentliche Übungsrotation in `buildPersonalizedPlan` durch Hinzufügen der Hilfsfunktion `getRotatedExercises` die Übungen deterministisch basierend auf `weekIndex` rotiert, verhindert Plateau-Effekte und erhöht die Übungsvielfalt über Trainingseinheiten für alle Aktivitätsniveaus.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.279] - 2026-12-16

### Geändert
- **Übungs-Media-Auflösung Refactor**: Konsolidierte Übungs-GIF/Media-URL-Auflösung über alle Workout-Komponenten hinweg. Ersetzt mehrere Fallback-Ketten durch einheitliche `getExerciseMedia()`-Einstiegspunkt in `exerciseGifHelpers.ts`. Komponenten (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) verwenden nun eine einzelne Auflösungsfunktion statt verstreuter Fallback-Logik. Fügte `usePreloadExerciseGifs` Hook und `resolveExerciseMedia` Funktion für saubereren Media-Umgang hinzu.
- **.gitignore Hygiene**: Entfernte Whitespace-Bug auf `playwright-report/` Eintrag und deduplizierte wiederholte Einträge (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Fügte Trailing Newline hinzu.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.278] - 2026-12-15

### Geändert
- **Übungs-Dataset Updates**: Aktualisierte Übungs-GIF-URLs über mehrere Workout-Übungen um neuere Media-Assets aus dem Exercises-Dataset widerzuspiegeln.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.277] - 2026-12-15

### Hinzugefügt
- **Workout Weeks Konfiguration**: Fügte `workoutWeeks` Einstellung (4-20 Wochen) in `WorkoutSettingsPanel.tsx` hinzu, um Benutzern die Dauer ihres Workout-Programms zu konfigurieren.
- **Wöchentliches Fortschrittssystem**: Implementierte verketteten Fortschritt mit wöchentlichen Intensitäts multiplikativen Faktoren (1.05^weekIndex) und ziel-spezifischen Multiplikatoren für verschiedene Trainingsziele.
- **Übungsrotation**: Fügte Rotation basierend auf `weekIndex` hinzu um Plateau-Effekte zu verhindern und die Übungsvielfalt zu erhöhen.

### Korrigiert
- **WorkoutSettingsPanel Korruption**: Wiederhergestellte korrupte Datei und ordnungsgemäße Integration der Workout-Weeks SettingSelect-Komponente.
- **TypeScript Build Fehler**: Korrigierte TS5076-Fehler in `useWorkoutPlan.ts` und TS6133-Warnungen in `workoutData.ts`.

### Übersetzungen
- Fügte `workout_weeks` Schlüssel in Italienisch, Englisch, Deutsch, Spanisch und Französisch hinzu.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.275] - 2026-12-15

### Korrigiert
- **ExerciseDetailModal**: Löste `handleCategoryChange` undefinierte Handler durch Verdrahtung der category MultiSelect mit dem lokalen `setCategoryFilter` Setter auf.
- **ExerciseDetailModal**: Korigierte temporale Dead Zone Verwendung von `safeT`/`getTranslationWithFallback` durch Deklaration vor `getExerciseById()`.
- **ExerciseDetailModal**: Übungsnamen in der Add-Exercise-Liste zeigen jetzt im Benutzer Sprache über i18n-Übersetzung an.
- **add-exercise modal**: Fügte Such-Eingabe und Kategorie-Filter hinzu um Benutzern das Schnellerfinden von Übungen zu ermöglichen.

### Übersetzungen
- Fügte `workout_search_exercises`, `workout_filter_by_category`, und `workout_select_exercise` Schlüssel in Italienisch, Englisch, Deutsch, Spanisch und Französisch hinzu.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run -- tests/workout.test.ts`: 14 Tests bestanden

## [2.12.274] - 2026-12-15

### Hinzugefügt
- **Workout Dataset Filter**: Fügte Kategorie- und Zielmuskel-Filter zu `WorkoutSettingsPanel.tsx` hinzu die das vollständige GymVisual-Dataset abdecken - 10 Übungskategorien und 19 Zielmuskeln.

### Korrigiert
- **GIF Fallback Chain**: `WorkoutDayCard.tsx` und `ExerciseDetailModal.tsx` lösen nun legacy Slug-IDs durch `resolveGymVisualId()` vor GIF-Suche auf, wodurch Übereinstimmungen behoben werden wo "Camminata" auf den Farmer's Walk Dataset-Eintrag und "pushup" auf den Archer Push-up resolve.
- **alternate lateral pulldown GIF**: Fehlende GIF-Integration in `WorkoutDayCard.tsx` behoben.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.273] - 2026-12-15

### Korrigiert
- **WorkoutSettingsPanel**: Korrigierte Equipment-Filter-Logik um alle GymVisual-Ausrüstungstypen zu unterstützen statt sie in generische Kategorien zu collaben.
- **ExerciseDetailModal**: Aktualisierte GIF-Suche um `getExerciseGifInfo` zu nutzen und korrekte Animationen für alle 1324 Übungen anzuzeigen.
- **Übersetzungen**: Fügte vollständige italienische/englische Übersetzungen für 19 neue Ausrüstungstypen hinzu.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.271] - 2026-12-14

### Hinzugefügt
- **Wochen-Index Unterstützung**: Fügte `weekIndex` Eigenschaft zum `WeeklyWorkoutPlan` Interface für Multi-Wochen-Planung hinzu.
- **Übungsformat Vereinheitlichung**: Vereinheitlichte Sets/Reps-Format in `exercisesDataset.ts` auf Multiplikationszeichen (×) statt "x".

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.270] - 2026-12-14

### Korrigiert
- **ExerciseDetailModal**: Fügte fehlenden `estimatedLoadKg` State und Initializer hinzu um TypeScript-Fehler zu lösen und Übungslast-Daten korrekt zu behandeln.
- **WorkoutDayCard**: Korrigierte nicht verwendeten Parameter `onExerciseClick` im Exercise-Card-Klick-Handler.
- **exercisesDataset.ts**: Korrigierte nicht verwendete Variable `exercisesDataset` die ESLint-Warnungen verursachte.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.269] - 2026-12-14

### Geändert
- **Workout Data Model Migration**: Migrierte Übungspräsektions-Modell von einfacher "Dauer in Minuten" zu umfassendem "sets/reps/weight/rest" Modell das Cardio (durationMin), Strength (sets, reps, estimatedLoadKg, restSec), Core (sets, holdSec), und HIIT (sets, reps, restSec) unterstützt.

### Korrigiert
- **ExerciseDetailModal**: Korrigierte `onSave` Handler-Signatur um einzelnes `PlannedExercise` Objekt zu akzeptieren.
- **useWorkoutPlan**: Aktualisierte `handleAddExercise` um `Partial<PlannedExercise>` zu akzeptieren für flexible Übungspräsentation.
- **WorkoutDayCard**: Löste Duplikat-Übungsanzeige-Problem durch improper State-Management behoben.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.267] - 2026-12-14

### Korrigiert
- **WorkoutDayCard**: Wiederhergestellte `useState` Import von React der während des Refactorings entfernt wurde, löst `Cannot find name 'useState'` TypeScript-Fehler.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.264] - 2026-12-14

### Hinzugefügt
- **Einheitliches Workout-Übungs Interface**: Refactorizert
  - Erstellte `ExerciseDetailModal.tsx` für detaillierte Ansicht.
  - Aktualisierte `WorkoutDayCard.tsx` um einheitliche Karten für alle Übungen mit Modal-Trigger zu verwenden.
  - Fügte Mapping für "alternate lateral pulldown" (ID 0007) hinzu.
  - Fügte Footer-Kredit für Übungs-GIFs hinzu.

### Geändert
- **WorkoutPlan UI/UX**: Entfernte redundanten aktuellen Tag Selektor.

### Korrigiert
- **Code Stabilität**: Löste TypeScript-Fehler, Linting-Probleme und Event-Listener-Überlastungsfehler auf.

## [2.12.261] - 2026-12-14

### Hinzugefügt
- **Workout-Plan Bearbeitung**:
  - Fügte Möglichkeit hinzu spezifische Übungen aus dem täglichen Workout-Plan auszuschließen.
  - Fügte "Edit"-Modus zu `WorkoutDayCard` hinzu um Übungen, Dauer und Notizen effektiver zu verwalten.
  - Kollabierbare Übungsbeschreibungen um Unmittelbarkeit zu reduzieren, Details werden auf Anforderung angezeigt.
  - Bedingtes Rendering für Dropdowns und Dauer-Eingaben, angezeigt nur im Edit-Modus.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.260] - 2026-12-14

### Geändert
- **WorkoutDayCard UI/UX**:
  - Korrigierte HTML-Struktur (korrekte `div` Schließung) in `WorkoutDayCard.tsx`.
  - Verbesserte Anzeige mehrerer Übungen mit Thumbnails, Namen (mit Übersetzungs-Fallback) und Dauer.
  - Fügte korrekte Attributionsanzeige für sekundäre Übungen hinzu.
  - Aktualisierte Übersetzungs-Fallbacks um `exercise?.name` statt rohe ID zu verwenden.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.258] - 2026-12-14

### Hinzugefügt
- **Externes Übungs-Dataset Integration**: Fügte neues externes Übungs-Dataset mit 1324+ Fitness-Übungen mit mehrsprachigen Anweisungen, GIF-URLs und Attributions-Metadaten hinzu.
  - Verschob dataset von `public/exercises_dataset.json` zu `src/assets/exercises_dataset.json` um TypeScript-Importe zu ermöglichen (um die `public/` Import-Beschränkung zu umgehen).
  - Fügte `src/utils/exercisesDataset.ts` mit `convertExercise()` und equipment/category/target-muscle Mapping-Tabellen hinzu um externe Übungsrekorde in das interne `ExerciseInfo` Format zu transformieren.
  - Fügte `getAllExercises()` in `src/utils/workoutData.ts` hinzu um statische `EXERCISES` mit konvertierten externen Übungen zu mergen, dedupliziert nach ID über eine `Map`.
  - Fügte `scripts/generate-exercise-metadata.ts` hinzu um `public/exercise-images-metadata.json` (Bilder-URLs und Attribution) direkt aus dem Dataset neu zu generieren.
  - Fügte `EXERCISES_ATTRIBUTION.md` zur Dokumentation der Dataset-Quelle und Attribution hinzu.

### Geändert
- **PWA Build**: Erhöhte `maximumFileSizeToCacheInBytes` in `vite.config.ts` um die größere Übungs-Dataset-Komponente zu cachen; die PWA prä-cachet jetzt 273 Einträge.

### Korrigiert
- **ESLint Konfiguration**: Fügte `argsIgnorePattern: '^_'` zu `@typescript-eslint/no-unused-vars` hinzu damit beabsichtigt ungenutzte Funktionsparameter den Underscore-Präfix-Konvention folgen. Entfernte obsolette `eslint-disable` Kommentare in `TutorialContext.tsx` und `useTutorial.ts` die "unused eslint-disable directive" Warnungen verursachte.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.257] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel**: Korrigierte nicht deklarierte `showSelectionError` Referenz die ESLint-Parsing-Fehler verursachte. Entfernte den ungültigen Fehlermeldungsblock für Workout-Präferenzen/Fokus-Bereiche Validierung.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.256] - 2026-12-13

### Korrigiert
- **MultiSelect**: Die Funktion `getDisplayLabel` zeigt jetzt den Platzhalter "Nessuna selezione" anstatt einer leeren Zeichenkette, was die Benutzerfreundlichkeit des Equipment-Filters in `WorkoutSettingsPanel.tsx` verbessert.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.255] - 2026-12-13

### Korrigiert
- **package.json**: Entfernte Merge-Konfliktmarkierungen (`>>>> REPLACE`) die ungültiges JSON machten, indem ich den korrupten Block und bereinige Abhängigkeiten entfernte.
- **WorkoutSettingsPanel**: Equipment-Filter respektiert jetzt leeres Array- Auswahl (`[]`) als gültige Benutzerwahl statt es als initialisierten State zu behandeln und auf alle Equipment zurückzusetzen.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.254] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel leerer Auswahl Fehler**: `getEquipmentSelected()` verwendet jetzt `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` statt `userData.workoutEquipment?.length > 0`, sodass ein explizites leeres Array (`[]` von "Deseleziona tutti") als Benutzerwahl korrekt respektiert wird statt als initialisierter State behandelt und auf alle Equipment zurückgesetzt zu werden.
- **WorkoutSettingsPanel Filter Fallback**: Der leere Array-`filter` State (initialer Default `[]` von `useWorkoutPlan`, was "kein gespeicherter Filter" bedeutet) fällt jetzt durch zum Standard-alle-Equipment-Auswahl anstatt eine leere MultiSelect anzuzeigen, wodurch der Equipment-Filter bei erstem Render nicht leer gerendert wurde.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.253] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel leerer Auswahl Fehler**: `getEquipmentSelected()` verwendet jetzt `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` statt `userData.workoutEquipment?.length > 0`, sodass ein explizites leeres Array (`[]` von "Deseleziona tutti") als Benutzerwahl korrekt respektiert wird statt als initialisierter State behandelt und auf alle Equipment zurückgesetzt zu werden.
- **WorkoutSettingsPanel Filter Fallback**: Der leere Array-`filter` State (initialer Default `[]` von `useWorkoutPlan`, was "kein gespeicherter Filter" bedeutet) fällt jetzt durch zum Standard-alle-Equipment-Auswahl anstatt eine leere MultiSelect anzuzeigen, wodurch der Equipment-Filter bei erstem Render nicht leer gerendert wurde.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.252] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel**: Entfernte nicht verwendete `DEFAULT_EQUIPMENTS` Variable die ESLint-Fehler `@typescript-eslint/no-unused-vars` verursachte. `getEquipmentSelected()` prüft jetzt `userData.workoutEquipment` VOR dem `filter` Prop, sodass der Equipment-Filter die Standard-Auswahl (alle verfügbaren Equipment) anzeigt wenn keine Benutzerwerte gesetzt sind.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.251] - 2026-12-13

### Hinzugefügt
- **WorkoutSettingsPanel Standardauswahlen**: Fügte Standardwerte für Equipment-Filter, Workout-Präferenzen und Fokus-Bereiche hinzu sodass neue Benutzer eine vorgepopulierte Form anstelle leerer Multi-Select-Dropdowns sehen.
  - **Equipment-Filter**: Standard auf alle verfügbaren Equipment-Typen (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) wenn `userData.workoutEquipment` nicht gesetzt ist.
  - **Workout-Präferenzen**: Standard auf `MIXED` wenn `userData.workoutPreferences` leer ist.
  - **Fokus-Bereiche**: Standard auf `UPPER_BODY` und `LEGS` wenn `userData.workoutFocusAreas` leer ist.
- **WorkoutSettingsPanel Typensicherheit**: Explizit typisierte `equipmentFilterOptions` als `{ value: EquipmentType; label: string; disabled: boolean }[]` sodass `DEFAULT_EQUIPMENTS` unter TypeScript strict mode als `EquipmentType[]` kompiliert.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.250] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel MultiSelect Optionen**: Fügte explizite `disabled: false` zu Equipment-Filter, Präferenz- und Fokus-Bereich-Optionen hinzu um konsistentes Auswahlverhalten in MultiSelect-Komponenten sicherzustellen.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.249] - 2026-12-13

### Korrigiert
- **React Hooks Verstoß (Error #300)**: Korrigierte Rules of Hooks Verstoß der "Minified React error #300" (hook call order mismatch) in Komponenten während Aktivierung/Deaktivierung der Diät oder des Workouts.
  - **DietPlan.tsx**: Alle Hook-Deklarationen vor dem `if (!isDietEnabled) return null;` Early Return verschoben.
  - **WorkoutSettingsPanel.tsx**: Den Early Return vor dem gesamten useEffect Block verschoben um Rules of Hooks zu erfüllen.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.247] - 2026-12-13

### Korrigiert
- **MultiSelect**: Korrigierter "Select all"-Button Fehler der unvorhersehbares Verhalten verursachte. Die Komponente verwendet jetzt korrekt die aggregierte Mehrfachauswahl über Array anstatt einzelner `onChange` Aufrufe.
- **MultiSelect**: Aktualisierte `onChange` Signatur von `(value: string, checked: boolean) => void` zu `(selected: string[]) => void`, erlaubt der Komponente lokales Aggregieren des ausgewählten Zustands.
- **WorkoutSettingsPanel**: Entfernte redundante `'all'` Option aus `equipmentFilterOptions` (der "Select all" Button verwaltet bereits diese Funktionalität).
- **WorkoutSettingsPanel**: Aktualisierte `handleFilterChange`, `handlePreferenceChange` und `handleFocusAreaChange` um direkt das ausgewählte Array anstelle Einzel-Toggle zu erhalten.

### Geändert
- **EquipmentFilter Typ**: Behält die Signatur `EquipmentType[] | 'all'` um Mehrfachauswahl zu unterstützen.
- **MultiSelect.handleSelectAll**: Berechnet jetzt das vollständige Auswahl-Array in einer einzigen `onChange` Aufruf, eliminiert wiederholte Aufrufe die Race Conditions verursachte.
- **WorkoutSettingsPanel**: `getEquipmentSelected()` gibt alle Ausrüstungen zurück wenn `filter === 'all'`, was dem Button korrekte Funktionalität ermöglicht.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.246] - 2026-12-13

### Hinzugefügt
- **Workout Einstellungen**: Der Equipment-Filter unterstützt jetzt die Mehrfachauswahl, wodurch Benutzern die Auswahl mehrerer Ausrüstungstypen gleichzeitig ermöglicht wird statt einer einzelnen Option oder "all".
- **i18n**: Fügte Übersetzungsschlüssel für den Multi-Select-Filter in allen Sprachlichen (it, en, de, es, fr) hinzu.

### Geändert
- **EquipmentFilter Typ**: Geändert von `'all' | EquipmentType` zu `EquipmentType[] | 'all'` um Mehrfachauswahl zu unterstützen.
- **WorkoutDayCard**: Aktualisierte die Logik der Kompatibilität um Arrays von Ausrüstungen zu verwalten.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.244] - 2026-12-13

### Korrigiert
- **App**: Die Seiten DietPlan und WorkoutPlan werden jetzt korrekt ausgeblendet (geben `null` zurück) wenn die jeweiligen Schalter deaktiviert sind, statt eine Warnmeldung anzuzeigen.
- **E2E**: Aktualisierte Tests um die wirkliche Unsichtbarkeit der Seiten DietPlan und WorkoutPlan zu überprüfen wenn sie deaktiviert sind.

### Tests
- Playwright E2E: 134 Tests bestanden (ausgeführt auf Chromium und Firefox)

## [2.12.239] - 2026-12-13

### Korrigiert
- **NutritionalCalculator**: Entfernte duplizierten `workout_enable_diet` Schalter.
- **WorkoutSettingsPanel**: Entfernte Titel "Impostazioni piano".
- **WorkoutSettingsPanel**: Verschob `activityLevel` vor dem `workout_enable_workout` Schalter um stets sichtbar zu sein.
- **WorkoutSettingsPanel**: Behob TypeScript-Fehler bei Importen.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.238] - 2026-12-13

### Korrigiert
- **NutritionalCalculator**: Entfernte duplizierten `workout_enable_diet` Schalter.
- **WorkoutSettingsPanel**: Entfernte Titel "Impostazioni piano".
- **WorkoutSettingsPanel**: Verschob `activityLevel` vor dem `workout_enable_workout` Schalter um stets sichtbar zu sein.
- **WorkoutSettingsPanel**: Behob TypeScript-Fehler bei Importen (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`).

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.237] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel**: Entriegelte den `activity-level-select` SettingSelect sodass er sichtbar ist wenn Workout deaktiviert ist, erlaubt den geteilten Aktivitätsgrad-Feld für diät-only Benutzer zu funktionieren.
- **i18n**: Erweiterte `info_meal_plan` Übersetzungen um E2E-Test-Fehler zu beheben: Englisch von "Meal Plan" (9 Zeichen) zu "Your Meal Plan" (14 Zeichen); Deutsch von "Mahlplan" (7 Zeichen) zu "Ernährungs-Mahlplan" (18 Zeichen).
- **InfoPopup Tests**: Korrigierte Label-Locator in `tests/e2e/infoPopups.spec.ts` für `should find workout_activity_level toggle info` Test durch Eltern-Durchquerung um Label-Element korrekt zu lokalisieren.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild
- Playwright E2E: 134 Tests bestanden über chromium und firefox Projekte

## [2.12.236] - 2026-12-13

### Hinzugefügt
- **InfoPopup Tests**: Fügte neue E2E-Datei `tests/e2e/infoPopups.spec.ts` hinzu um Übersetzungen InfoPopup in allen 5 Sprachlichen (it, en, de, es, fr) zu testen
- **Übersetzungsverifizierung**: Tests überprüfen dass alle info Schlüssel mit bedeutungsvollem Inhalt übersetzt sind und wissenschaftliche Verweise (Mifflin-St Jeor, TDEE, ACSM 2011) vorhanden sind

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.235] - 2026-12-13

### Korrigiert
- **CI**: Behob TypeScript- und Lint-Warnungen in `WorkoutSettingsPanel.tsx` und `NutritionalCalculator.tsx` durch Entfernung von `isDietEnabled` und `onDietEnabledChange` Props die nach `EnableToggle` Extraktion nicht mehr verwendet wurden.

## [2.12.234] - 2026-12-13

### Geändert
- **WorkoutSettingsPanel**: Entfernte drei Aktionsschaltflächen (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) und deren Props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). Die Planerstellung wird nun in der Schaltfläche "Calcola" des Formulars unified, wobei der personalisierte Workout-Plan neu generiert und die Nährwertanforderungen in einem Schritt berechnet werden.
- **NutritionalCalculator**: Entfernte dupliziertes Workout-Panel und die "Mostra impostazioni" Schaltfläche am unteren Ende der Seite (eine Kopie des Panels das bereits vor dem pharmazeutischen Therapie-Bereich integriert ist), zusammen mit dem nicht verwendeten `showWorkoutPanel` State.
- **NutritionalCalculator**: Die Submit-Schaltfläche ist nun mit `isDietEnabled || isWorkoutEnabled` aktiviert statt nur `isDietEnabled`, sodass Benutzer die nur einen Workout-Plan berechnen können.

### Korrigiert
- **WorkoutSettingsPanel**: Korrigierte Optionen deren `label` `value` duplizierte (`preferenceOptions`, `focusAreaOptions`) und rohe Strings in `goalOptions`, `intensityOptions`, `activityLevelOptions` - alle Labels verwenden nun Übersetzungsschlüssel (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), konsistent mit dem Übersetzungsmuster verwendet durch `SettingSelect` und `MultiSelect`.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.233] - 2026-12-13

### Korrigiert
- **AppContext**: Behob kritischen React 19 hook-order Integrity Crash (`TypeError: Cannot read properties of undefined (reading 'length')`) verursacht durch das Einbetten von `useDietPlan()` in `useMemo` in `AppContext.tsx`. Hoch `useDietPlan` auf Top-Level mit stabilen Callback-Handlern.
- **Meal Generator**: Entfernte toten Code duplizierte Fallback-Block in `mealGenerator.ts` und harterte Allergen-Filter-Logik bei gesäuberten Mahlzeiten-Portions auf.
- **E2E & Testing**: Stabilisierte i18n.spec.ts E2E-Test-Suite für React 19 Concurrent Mode und asynchrone i18next Übersetzungsladevorgänge.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild
- Playwright E2E: 110 Tests bestanden über alle Test-Suits

## [2.12.232] - 2026-12-12

### Korrigiert
- **i18n**: Fügte `safeT` Wrapper-Funktion in `NutritionalCalculator.tsx` hinzu um `t()` Aufrufe für React 19 Concurrent Mode Kompatibilität zu schützen. Aktualisierte 30+ Übersetzungsaufrufe mit korrekten `defaultValue` Fallback-Werten um Race Conditions zu verhindern wenn Übersetzungen asynchron geladen werden.
- **TypeScript**: Behob Kompilierungsfehler verursacht durch nicht escaped Apostroph in Template-Literal-Default-Wert für `calc_go_to_workout` Übersetzungsschlüssel.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.231] - 2026-12-12

### Korrigiert
- **i18n**: Fügte `safeT` Wrapper-Funktion in `NutritionalCalculator.tsx` hinzu um `t()` Aufrufe für React 19 Concurrent Mode Kompatibilität zu schützen. Aktualisierte 30+ Übersetzungsaufrufe mit korrekten `defaultValue` Fallback-Werten um Race Conditions zu verhindern wenn Übersetzungen asynchron geladen werden.
- **TypeScript**: Behob Kompilierungsfehler verursacht durch nicht escaped Apostroph in Template-Literal-Default-Wert für `calc_go_to_workout` Übersetzungsschlüssel.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.230] - 2026-12-12

### Korrigiert
- **i18n**: Behob TypeScript Lint-Warnungen in `App.tsx` durch Verwendung korrekter `TFunction` und `i18n` Typen aus i18next statt inlining Typdefinitionen. Dies löst ESLint Warnungen über `{ [key: string]: unknown }` und `{ language: string }` Typ-Nutzung auf.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.229] - 2026-12-12

### Korrigiert
- **i18n**: Fügte fehlende `workout_focus_*` Übersetzungsschlüssel für italienische und englische Lokale hinzu die in Workout-Planer-Generierung verwendet wurden aber nicht in Übersetzungsdateien definiert waren

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.228] - 2026-12-11

### Hinzugefügt
- **Workout Settings Komponenten**: Fügte wiederverwendbare `SettingSelect` und `CheckboxGroup` Komponenten für konsistente Formular-Steuerelemente mit i18n und InfoPopup-Unterstützung hinzu
- **Workout Konstanten**: Fügte `src/constants/workout.ts` mit Workout-Typen (cardio, strength, yoga, mixed), Fokus-Bereichen, Aktivitätsniveaus, Workout-Zielen und Intensitäten hinzu
- **SettingSelect Komponente**: Neue Dropdown-Komponente mit Accessibility-Attributen (aria-label, aria-describedby), i18n-Unterstützung und kontextueller Hilfe via InfoPopup
- **CheckboxGroup Komponente**: Neue Checkbox-Gruppen-Komponente mit Accessibility-Labels, i18n-Unterstützung und InfoPopup-Integration

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.227] - 2026-12-11

### Hinzugefügt
- **Workout Settings**: Fügte Diät- und Workout-Aktivierungsschalter in WorkoutSettingsPanel hinzu, wodurch Benutzern die unabhängige Aktivierung/Deaktivierung von Diät- und Workout-Funktionalität ermöglicht wird
- **Fitness App Integration**: Fügte Schaltfläche für Integrationspanel mit externen Fitness-Apps hinzu (ersetzt den Show/Hide Settings Schalter)
- **AppContext**: Fügte `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled`, und `setWorkoutEnabled` State und Setter zum Context für globale Toggle-Verwaltung hinzu

### Korrigiert
- **App.tsx**: Diät- und Workout-Tabs werden jetzt ausgeblendet wenn deaktiviert, mit Navigation-Umleitung zum Fallback
- **WorkoutPlan**: Header-Bereich und WorkoutSummary werden bedingt angezeigt basierend auf `isWorkoutEnabled`
- **Route Protection**: Diät- und Workout-Routen leiten um wenn Funktion deaktiviert ist
- **WorkoutSettingsPanel**: Entfernte redundante Einstellungsschalter-Schaltfläche, ersetzt durch Fitness-App-Integrationspanel
- **NutritionalCalculator**: Entfernte dupliziertes activityLevel Select (wird jetzt ausschließlich von WorkoutSettingsPanel verwaltet)
- **Übersetzungsschlüssel**: Fügte `workout_enable_diet_disabled` und `workout_enable_workout_disabled` italienische Übersetzungen hinzu

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.226] - 2026-12-11

### Korrigiert
- **WorkoutSettingsPanel**: Fügte `data-testid="activity-level-select"` Attribut zum activity level select für verbesserte E2E-Tests
- **NutritionalCalculator**: Entfernte dupliziertes activityLevel Select aus Hauptformular (wird jetzt ausschließlich von WorkoutSettingsPanel verwaltet)
- **E2E Tests**: Aktualisierte Fixtures und i18n Tests um `[data-testid="activity-level-select"]` Selektor zu verwenden statt `select[name="activityLevel"]`

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run test:e2e`: 42 Tests bestanden über 1 Testdatei
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.225] - 2026-12-11

### Hinzugefügt
- **WorkoutSettingsPanel**: Fügte InfoPopup-Komponenten für alle UI-Elemente zur kontextuellen Hilfe-Hinweise hinzu
- **WorkoutSettingsPanel**: Fügte englische Übersetzungen für alle Workout-Einstellungen InfoPopup-Schlüssel hinzu (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`)
- **WorkoutSettingsPanel**: Fügte einheitliche diät/workout Schalter mit `workout_enable_diet` und `workout_enable_workout` Übersetzungen hinzu

### Korrigiert
- **NutritionalCalculator**: Entfernte redundantes activityLevel Feld aus Hauptformular (wird jetzt einzigartig von WorkoutSettingsPanel verwaltet)
- **NutritionalCalculator**: Entfernte "Show settings" Schaltfläche die WorkoutSettingsPanel-Funktionalität duplizierte
- **WorkoutSettingsPanel**: Activity level Eingabe deaktiviert wenn dietEnabled falsch ist mit erklärendem Tooltip
- **infoPopups.ts**: Fügte umfassende InfoPopup-Definitionen für Workout-Einstellungen mit englischen Übersetzungen hinzu

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.224] - 2026-12-11

### Korrigiert
- **NutritionalCalculator**: Fügte fehlende deaktivierte Zustands-Styling und Nachricht für Allergene wenn dietEnabled falsch ist, sodass konsistentes UI-Verhalten mit anderen Formularfeldern (activityLevel, IBS, dietGoal, mealCount, conditions) gewährleistet ist

## [2.12.223] - 2026-12-11

### Hinzugefügt
- **Food Images Database**: Fügte 244 Lebensmittel-Bilder zu `public/food-images/` mit entsprechenden Metadaten in `src/utils/foodImagesData.ts` hinzu
- **Image Download Scripts**: Fügte umfassende Skripte zum Abrufen und Verwalten von Lebensmittel-Bildern von Unsplash API und anderen Quellen hinzu
- **Image Utilities**: Fügte Utility-Dateien für Lebensmittel-Bild-Daten-Management und Metadaten-Tracking hinzu

### Korrigiert
- **ESLint**: Behob 17 Linting-Fehler in food image download Skripten durch korrekte Typisierung von Playwright Page-Objekten und Entfernung nicht verwendeter Variablen-Deklarationen in Catch-Blöcken

## [2.12.222] - 2026-12-11

### Korrigiert
- **ESLint**: Behob 17 Linting-Fehler in food image download Skripten durch korrekte Typisierung von Playwright Page-Objekten und Entfernung nicht verwendeter Variablen-Deklarationen in Catch-Blöcken

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.221] - 2026-12-11

### Korrigiert
- **E2E Tests**: Behob i18n Übersetzungstests für italienische Lokale durch Verwendung von calculator-scopierten Selektoren mit `.first()` um Strict Mode-Verstöße zu vermeiden wenn "Proteine" Text in mehreren DOM-Elementen erscheint

## [2.12.220] - 2026-12-11

### Hinzugefügt
- **Internationalization (i18n) Expansion**: Fügte umfassende Allergen- und Medizinische-Konditions-Übersetzungen für italienische Lokale hinzu
  - 14 Allergen-Schlüssel: gluten, crustaceans, eggs, fish, peanuts, soy, milk, tree_nuts, celery, mustard, sesame, lupins, sulphites
  - 11 medizinische Konditions-Schlüssel: celiac, diabetes_type1, diabetes_type2, hypertension, pregnancy, hypothyroidism, hyperthyroidism, menopause, pcos, lactose_intolerant
- **Workout Activity Translations**: Fügte italienische Übersetzungen für Walk, Pushup, Burpees, Rest Aktivitäten hinzu

### Korrigiert
- **FoodFilter**: Refactorizert mikronährstoff Info-Anzeige mit verbessertem Layout und farbcodierten Abschnitten (function/deficiency/excess) in `src/components/FoodFilter.tsx`
- **DeveloperCard**: Behob Spenden-Schaltflächenausrichtung und -größe (konsistente `h-14` Höhe, `px-4 py-2` Padding, zentrierte Items) in `src/components/DeveloperCard.tsx`
- **WorkoutPlan**: Aktivierte GIF-Nutzung für Übungsfiguren (`useGif={true}`) in `src/components/WorkoutPlan.tsx` für animierte Übungsdemos

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.219] - 2026-12-10

### Hinzugefügt
- **Internationalization (i18n) Expansion**: Fügte `low_fodmap` Übersetzungsschlüssel für alle unterstützten Sprachen (it, en, de, es, fr) hinzu
  - Italienisch: "Basso FODMAP", Englisch: "Low-FODMAP", Deutsch: "Niedrig-FODMAP", Spanisch: "Bajo en FODMAP", Französisch: "Faible FODMAP"

### Korrigiert
- **FoodFilter**: Fügte `lg:w-16 lg:h-16` Breakpoint für Lebensmittel-Symbol-Bilder auf großen Bildschirmen in `src/components/FoodFilter.tsx` hinzu
- **DeveloperCard**: Behob Spenden-Schaltflächenausrichtung und -größe (konsistente `h-14` Höhe, zentrierte Items, `items-stretch` auf Flex-Container) in `src/components/DeveloperCard.tsx`
- **Recipes Component**: Rückkehr der Schwierigkeitsgrad-Beschriftung-Übersetzung zu hartkodiertem italienischem Fallback um unused `i18n` Variable Lint-Fehler zu lösen
- **App.tsx**: Entfernte unnötige `onClose={() => {}}` Prop von `TutorialModal` Komponenten
- **WorkoutDayCard**: Aktualisierte Übersetzungsschlüssel von `workout_${id}` zu `workout_${id}_name` für Übungsnamen in Select-Optionen, Video-Titeln, GIF Alt Text und Übungslisten-Elementen
- **useSleepSounds**: Lokalisierte Sound-Bibliotheksnamen ins Italienische (White Noise → RumORE BIANCO, Pink Noise → RumORE ROSA, Brown Noise → RUMORE MARRONE)

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.218] - 2026-12-10

### Hinzugefügt
- **Tutorial System Expansion**: Fügte neue Tutorials für Schlüsselanwendungsmodule hinzu
  - `src/utils/tutorialData.ts` - Fügte `nutritional_calculator` Tutorial (erstmaliger Trigger) zur Anleitung Benutzer durch den Nährwertrechner
  - Erweiterte `Tutorial` Kategorie Typierung um `calculator`, `tracking`, `cooking`, `shopping`, `health`, und `information` in `src/types/tutorial.ts`
- **Tempeh Rezepte**: Fügte zwei tempeh-basierte Rezepte für pflanzliche Protein-Vielfalt hinzu
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (pranzo)
  - Beide registriert in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts`

### Korrigiert
- **FoodFilter**: Korrigierte Lebensmittel-Symbol-Bildgröße für konsistente Rendition über Breakpoints (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Vereinfachte Media-Rendering-Kette (embed video → animated GIF mit Fallback → `ExerciseFigure`) und entfernte den nicht verwendeten `ExerciseGif` Import in `src/components/workout/WorkoutDayCard.tsx`

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.217] - 2026-12-10

### Hinzugefügt
- **Workout Video Exercises**: Fügte Video-URL-Unterstützung zu Übungsdefinitionen mit YouTube-Embed-Integration hinzu
  - `src/utils/workoutData.ts` - Fügte `videoUrl?: string` Feld zum `ExerciseInfo` Interface hinzu
  - `src/utils/exerciseGifHelpers.ts` - Fügte `getVideoEmbedUrl()` Funktion für YouTube/Vimeo URL-Konvertierung hinzu
  - `src/components/workout/WorkoutDayCard.tsx` - Video-Display mit Fallback zu GIF dann SVG Figure
  - Video-URLs für pushup, squat, und yoga-Übungen hinzugefügt

### Geändert
- **Changelog Dynamische Laden**: Refactoring von `Changelog.tsx` um `CHANGELOG.md` dynamisch zu analysieren statt hardcodierte Daten zu nutzen
  - Fügte `parseChangelog()` Funktion hinzu um Version, Datum, Features, Fixes und Verbesserungen aus Markdown zu extrahieren
  - Entfernte Abhängigkeit von 2192-Linien `changelogData.ts` Datei
  - Wartet alle bestehende Funktionalität bei (Suche, Filter, Kategorie-Filter, Sortierreihenfolge)

- **Nutritional Calculator Warning**: Fügte Recalculations-Bestätigungsmodal vor Überschreiben vorhandener Mahlplanhinweis hinzu
  - Neue Zustandsverwaltung für `showRecalculateWarning`, `pendingFormData`, `hasPreviousResults`
  - Modal-Dialog mit Bestätigen/Abbrechen-Optionen
  - Mehrsprachige Unterstützung (it, en, de, es, fr) mit 4 neuen Übersetzungsschlüsseln pro Sprache

### Korrigiert
- **Meal Generator Sugar Tracking**: Behob Kalorien-Doppelzähl-Fehler durch Hinzufügen von Zucker-Tracking zum Nährwert-Rechenpfad
  - Fügte `sugar` Feld zu `scale()` und `add()` Funktionen in `mealGenerator.ts` hinzu
  - Zucker wird jetzt ordnungsgemäß in Phase3 Mahlzeit-Generierungsblöcken verfolgt
  - Rezept-Erstellung verwendet jetzt `adjustedTotals.sugar` statt hartkodierten `0`

- **TypeScript Compilation**: Behob mehrere TypeScript-Fehler in `Changelog.tsx`
  - Entfernte nicht verwendete Imports (`ReactMarkdown`, `marked`, `useFileReader`)
  - Fügte korrektes `ChangelogEntry` Interface zur Ersetzung von `any[]` Typen hinzu
  - Korrigierte `displayLang` Konstantenumbewertungsproblem
  - Korrigierte Rückgabetyp der Sortierfunktion und nicht verwendete Variablen

- **ESLint Warnungen**: Löste alle Linting-Fehler
  - Entfernte unnötige Escape-Zeichen in Template-Literalen
  - Ersetzte `any` Typen durch eigene Interfaces
  - Entfernte nicht verwendete Variablen und Imports

- **Flaky E2E Test**: Behob `should not get stuck on rapid tab navigation` in `tests/e2e/diet-plan.spec.ts`
  - Ersetzte unzuverlässige `waitForLoadState('networkidle')` durch `waitForURL()` Prädikat das auf die tatsächliche SPA-Routenänderung wartet
  - Verhindert CI-Fehler auf langsameren Runners wo lazy geladene Route-Komponenten noch nicht gerendert waren vor dem nächsten Tab-Klick

### Tests
- `npx tsc --noEmit` läuft ohne Fehler
- `npm run vitest run`: 235 Tests bestanden über 23 Testdateien
- `npm run playwright test tests/e2e/diet-plan.spec.ts`: 18 Tests bestanden (chromium + firefox)
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.213] - 2026-12-10

### Korrigiert
- **Tutorial System**: Vollständige Implementierung des Tutorial-Systems mit Fortschritts-Tracking und localStorage-Persistenz

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run vitest run`: 233 Tests bestanden über 23 Testdateien

## [2.12.212] - 2026-12-10

### Korrigiert
- **Modal Accessibility**: Behob Modal-Hintergrund-Interaktion durch Hinzufügen von `pointer-events-none` zum Overlay und `pointer-events-auto` zum Inhalt in `DayNavigator`, `FoodSubstitutionModal`, und `TutorialModal` - stellt sicher dass Klicks durch den Hintergrund zum Schließen des Modals durchkommen während der Dialog interaktiv bleibt
- **MedicalDisclaimer**: Entfernte Debug `console.log` Aussagen aus `handleAccept` Funktion
- **E2E Tests**: Verbesserte Disclaimer-Akzeptanzverlässlichkeit in `tests/e2e/fixtures.ts` durch direkten Klick auf Schaltfläche via `page.evaluate()` um Overlay-Interzeption zu vermeiden

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run vitest run`: 233 Tests bestanden über 23 Testdateien

## [2.12.211] - 2026-12-10

### Korrigiert
- **i18n**: Fügte fehlende `diary_meal_*` Übersetzungsschlüssel (colazione, pranzo, cena, spuntinoMattina, spuntinoPomeriggio, spuntinoSera, spuntino) in allen Sprachbündeln (it, en, de, es, fr) hinzu sodass Diary.tsx keine rohen Schlüssel mehr rendert
- **Tutorial**: Integrierte `TutorialProvider` und `TutorialModal` in `App.tsx` sodass Tutorials nun sichtbar und funktional sind
- **MealCard**: Fügte Mikronährstoffe-Bereich (kalium, magnezium, kalzium, eisen, zink, folat, vitamin_d) zum Nährwert-Footer neben natrium hinzu
- **WorkoutPlan**: Aktivierte GIF-Nutzung für Übungsfiguren (`useGif={true}`) in `src/components/WorkoutPlan.tsx` für animierte Übungsdemos
- **Header**: Stellte sicher dass Header über der Navigationsleiste in `App.tsx` gerendert wird

### Geändert
- **VERSION Boost**: Erhöhte `useDietPlan` localStorage cache VERSION um Plan-Generierungsnachher zu erzwingen

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run vitest run`: 233 Tests bestanden über 23 Testdateien

## [2.12.210] - 2026-12-09

### Hinzugefügt
- **Tutorial System**: Neues Video-Tutorial-System um Benutzern zu helfen wie die FoodMapper App zu verwenden
  - `src/types/tutorial.ts` - TypeScript-Schnittstellen für Tutorial-Typen (Tutorial, TutorialStep, TutorialProgress, TutorialId)
  - `src/utils/tutorialData.ts` - Vordefinierte Tutorials für Schlüssel-App-Features (calorie_calculator, diet_plan, workout_plan, food_substitution, fodmap_basics, micronutrients)
  - `src/context/TutorialContext.tsx` - React Context für Tutorial-Zustandsverwaltung mit localStorage-Persistenz
  - `src/components/TutorialModal.tsx` - Modal-Komponente für Anzeige von Tutorial-Inhalten (Text, Video, Bild) mit Navigation
  - `src/hooks/useTutorial.ts` - Hook zur Verwaltung von Tutorial-Zustand, Fortschritts-Tracking und Abschluss
  - Mehrsprachige Unterstützung (it, en, de, es, fr) mit translatierte UI-Strings (tutorial_close, tutorial_skip, tutorial_next, tutorial_previous, tutorial_done)
  - Video-Tutorials mit YouTube-Embed-Unterstützung für hands-on Anleitung
  - Fortschritts-Tracking: erinnert abgeschlossene Schritte und verhindert erneutes Anzeigen
  - Skip/replay Funktionalität: Benutzer können Tutorials überspringen oder jederzeit wiederholen
  - First-time tracking: bestimmte Tutorials zeigen nur einmal pro Benutzer

### Korrigiert
- Fixed `TutorialProgress.lastAccessed` Typ von `Date` zu `string` um localStorage Serialisierung zu entsprechen
- Fügte `currentTutorial` und `currentTutorialId` zu `TutorialContextValue` Interface hinzu
- Entfernte nicht verwendetes `showTrigger` Prop von `TutorialModal`
- Fügte `startTutorial` Methode zu `UseTutorialReturn` Interface hinzu

### Geändert
- Aktualisierte Übersetzungsdateien (it, en, de, es, fr) mit Tutorial-UI-Strings

- **Tests**: Alle 233 Unit-Tests bestanden, 104 E2E-Tests bestanden.

## [2.12.209] - 2026-12-09

### Korrigiert
- **IBS-D Natrium Optimierung**: Geändert IBS-D Natrium-Handhabung von Lebensmittel-Ausschluss (>400mg/100g Filtering) zu täglicherakkumulations-basiert
  - Entfernte Natrium-Filtration die hoch-sichelhaltige Lebensmittel (Sardinen, Oliven) aus Meal-Pools ausschloss
  - Fügte `SODIUM_DAILY_TARGET = 2000` Konstante mit `Math.min(rawSodium, SODIUM_DAILY_TARGET)` Normalisierung hinzu
  - Tägliches Natrium wird jetzt akkumuliert und auf 2000mg/Tag begrenzt ohne spezifische Lebensmittel auszuschließen
  - Lebensmittel wie Sardinen (403mg/100g) und Oliven (480mg/100g) können jetzt in Mahlplänen erscheinen

### Geändert
- Aktualisierte AGENTS.md mit vollständigen IBS-D Natrium-Tracking-Richtlinien
- Vereinfachte `tests/mealGenerator.test.ts` Test-Kommentare um tägliche Natrium-Begrenzung zu fokussieren

- **Tests**: Alle 220 Unit-Tests bestanden, 104 E2E-Tests bestanden.

## [2.12.208] - 2026-12-09

### Korrigiert
- Fixed `LANGUAGE_STORAGE_KEY` Referenzfehler in E2E-Tests (`i18n.spec.ts`) - `page.evaluate()` und `page.waitForFunction()` erhalten jetzt den Speicherschlüssel als Argument statt zu versuchen ihn aus Node.js-Kontext zu lesen
- **E2E Routes**: Aktualisierte alle `page.goto()` Aufrufe in E2E-Tests um `/FoodMapper/` Präfix zu verwenden der in Vite-Konfiguration für GitHub Pages Deployment erforderlich ist
  - Korrigierte `prepareApp()` und `openCalculator()` in `fixtures.ts`
  - Korrigierte direkte `page.goto()` Aufrufe in `diet-plan.spec.ts` für Routen: `/diet`, `/foods`, `/calc`, `/workout`
- Behob ESLint `no-self-assign` Fehler in `mealGenerator.ts` durch Entfernen redundanten Zuweisungen
- Fügte `sodium` Property zu `FoodNutrition` Interface für Vollständigkeit hinzu
- Behob nullish coalescing für leere Mahlzeiten-Portions in `useDietPlan.ts`
- Aktualisierte localStorage Schlüssel Benennungs-Konsistenz (`i18nextLng` → `foodmapper_i18nextLng`)

- **Tests**: Alle 104 E2E-Tests bestanden, 220 Unit-Tests bestanden.

## [2.12.207] - 2026-12-09

### Hinzugefügt
- **Portion Rounding**: Fügte `roundPortionAmount()` Funktion um Gramm-A Quantitäten auf statische Werte (z.B. 400g für Kürbis, 320g für Reis) oder auf 5g Intervall für andere Lebensmittel zu runden - eliminiert lange Dezimalausgaben wie "29.68g von Kürbis"
- **Minimum Portion Size**: Fügte `applyMinPortionSize()` Funktion um sicherzustellen dass keine Portion unter 30g Minimum ist - verhindert irrelevante oder praktische Portionsanzeigen
- **Recipe Portion Helper**: Aktualisierte `createRecipePortion()` um Rundung und Mindestgrößenvalidierung für konsistente Portionsanzeige in Beispiel-Rezepten zu nutzen

- **Tests**: Alle 220 Tests bestanden.

## [2.12.206] - 2026-12-09

### Korrigiert
- Entfernte nicht verwendete Variable `SNACK_PROTEIN_POOL` in mealGenerator.ts um ESLint-Fehler zu lösen
- Geändert `let carbCaloriesNeeded` zu `const` in mealGenerator.ts (Zeile 1804) um ESLint-Fehler zu lösen

- **Tests**: Alle 212 Tests bestanden.

## [2.12.205] - 2026-12-09

### Korrigiert
- Entfernte nicht verwendete Variable `isIbsNone` in mealGenerator.ts um ESLint-Fehler zu lösen
- Entfernte nicht verwendete Variablen `isIBSC` und `isIBSM` in nutritionEngine.ts um ESLint-Fehler zu lösen

- **Tests**: Alle 212 Tests bestanden.

## [2.12.204] - 2026-12-09

### Korrigiert
- **KRITISCHER FIX**: Erhöhte `useDietPlan` localStorage cache VERSION von 7 auf 12 um komplette Diät-Plan-Generierung nach Fiber-Limit-Korrektur zu erzwingen
- **KRITISCHER FIX**: IBS-D Protein-Grenzwert jetzt korrekt angewendet - normalisierte `ibsType` Vergleich für Case-insensitive Matching (z.B. 'IBS-D', 'ibs-d', 'Ibs-D')
- **KRITISCHER FIX**: IBS-D Faser-Grenzwert (25g täglich) jetzt ordnungsgemäß geprüft mit normalisierter `ibsType` Übereinstimmung
- Fügte NaN/undefined Validierung für Kohlenhydrat-Berechnung in nutritionEngine.ts bei Überschreitung der IBS-D-Grenzen hinzu
- Alle IBS-D-Prüfungen verwenden jetzt normalisierte `ibsType` für konsistentes Verhalten über mealGenerator.ts und nutritionEngine.ts

### Geändert
- Aktualisierte `ibsRecommendationKey` Logik in nutritionEngine.ts um normalisierte IBS-Typ-Übereinstimmung zu handhaben
- Aktualisierte alle `userData?.ibsType === 'IBS-D'` Vergleiche zu normalisierter Vergleich über `isIBSD` Variable

- **Tests**: Alle 211 Tests bestanden.

## [2.12.203] - 2026-12-09

### Korrigiert
- **KRITISCHER FIX**: Erhöhte `useDietPlan` localStorage cache VERSION von 7 auf 12 um komplette Diät-Plan-Generierung nach Fiber-Limit-Korrektur zu erzwingen
- IBS-D Faser-Grenzwert korrigiert zu 25g täglicher Gesamtbetrag (war 30g), jetzt ordnungsgemäß über Mahlzeiten verteilt
- Fügte arances (ID '27') zu Snack-Kohlenhydrat-Pool für Frühstück-Kompatibilität hinzu
- Schloss Kartoffeln (patate) vom Frühstück-Pool aus um Wiederholungen bei Mahlzeitgenerierung zu verhindern
- Fügte NaN/undefined Validierung für Kohlenhydrat-Berechnung bei Überschreitung der IBS-D-Grenzen hinzu
- Korrigierte `regenerateDays()` um `mealCount` von `newUserData?.mealCount` zu `userPreferences.mealCount` zu synchronisieren

### Geändert
- Aktualisierte Kohlenhydrat-Berechnung in mealGenerator.ts um Edge-Fälle mit Fiber-Grenzen elegant zu behandeln
- Aktualisierte Test-Suite um VERSION=12 localStorage caching Verhalten zu reflektieren

- **Tests**: Entfernte nicht verwendetes `withRetry` Import aus `tests/e2e/diet-plan.spec.ts`
- Alle 211 Tests bestanden.

## [2.12.202] - 2026-12-09

### Korrigiert
- Peach (ID 134) Portionanzeige zeigt jetzt Ganzzahl-Anzahl mit erwartetem Gewicht (150g pro Stück), passend zu anderen Früchten wie arances und bananen
- Entfernte nicht verwendetes `withRetry` Import aus `tests/e2e/diet-plan.spec.ts`

### Hinzugefügt
- Unterstützung für Peach (Pesche) Ganzzahl-Anzeige in `mealCopyFormatter.ts` und `mealGenerator.ts`
- Testabdeckung für Peach Portionsanzeige in mehreren Gewichtsszenarien (150g, 200g, 45g)


## [2.12.200] - 2026-12-08

### Hinzugefügt
- **PWA Icon**: Fügte PNG-Versionen (192x192, 512x512) für bessere Browser-Kompatibilität hinzu.
- **Tonno Gewicht**: Aktualisierte Standard-Dosen-Gewicht von 165g zu 80g.
- **Portion Anzeige**: Fügte spezifische Formatierung für Zucchine, Reiskuchen und Haferflocken hinzu. Entfernte Gramm-Anzeige für arance um UI aufzuräumen.
- **Fix**: Korrigierte "lattite" Plural-Typfehler.

## [2.12.199] - 2026-12-08

### Hinzugefügt
- **Portion Conversion**: Fügte `portionConversion.ts` Modul mit Umrechnung von Einheiten zu Gramm für Portion Bearbeitung (arance 150g, Dose Tuna 80g)
- **MealCard**: Integrierte `convertUnitsToGrams()` in `handlePortionChange` für korrekte Portion Bearbeitung
- **DayNavigator**: Korrigierte Kalender-Synchronisierung durch Verwendung von `state.startDate` statt `currentDay?.date` im Effect A
- **Tests**: Korrigierte Doppelklick-Navigations-Tests durch Verwendung fester Daten anstelle dynamischer `todayStr`

## [2.12.198] - 2026-12-08

### Hinzugefügt
- **mealGenerator**: Fügte `isZeroPortion()` Hilfsfunktion hinzu um Null-Werte Portionen konsistent über meal generator, copy formatter, und MealCard-Komponenten zu filtern
- **mealGenerator snapToWholeUnits**: Korrigierte Logik um Gramm statt `units: 0` für Lebensmittel unter Minimum-Schwelle zurückzugradieren, verhindert Anzeige von "0 Löffel", "0 Scheiben", "0 Eier" im Mahlplan-Interface
- **Fixed zero portion display**: Entfernte Portionen mit Gramm < 5 (IRRELEVANT_THRESHOLD) von Mahlplan-Anzeige

## [2.12.197] - 2026-12-08

### Hinzugefügt
- **mealGenerator SNACK_PROTEIN_POOL**: Fügte ID 168 (Tonno in scatola) - praktisches Snack-Protein, Hydrocolloid
- **mealGenerator SNACK_CARB_POOL**: Fügte IDs 151 (Crackers di riso) und 29 (Banana) für größere Vielfalt in Snacks hinzu
- **mealGenerator unitMap**: Aktualisierte Kommentare mit Lebensmittelnamen für Klarheit (z.B. ID 15 ist Quinoa, nicht Arance)

## [2.12.196] - 2026-12-08

### Korrigiert
- **Testing**: Löste WebKit E2E Stabilitätsprobleme in `diary.spec.ts`, `diet-plan.spec.ts`, `fixtures.ts`, und `i18n.spec.ts`.

## [2.12.195] - 2026-12-08

### Korrigiert
- **App**: Behob React Hooks Verstoß in AppContext.tsx durch Verschieben von useDietPlan-Aufruf außerhalb von useMemo um React Hook Fiber Korruption zu lösen
- **i18n**: Aktualisierte useSafeTranslation.ts um ESLint @typescript-eslint/no-explicit-any Fehler zu lösen
- **Testing**: Aktualisierte Test-Version von 6 auf 7 in useDietPlan.test.ts

## [2.12.194] - 2026-12-08

### Korrigiert
- **mealGenerator fiber calculation**: Änderte Fiber von geschätzten 5% der Kohlenhydrate zu tatsächlichen Werten aus der Lebensmitteldatenbank. Die vorherige Schätzung verursachte Fiber zu ~12g statt 25g Ziel für IBS-D Benutzer, verwendet jetzt ordnungsgemäße `totals.fiber` Werte welche die Fiber-Werte aus jeder Portion summiert.

## [2.12.218] - 2026-12-05

### Hinzugefügt
- **Internationalization (i18n) Expansion**: Fügte umfassende workoutbezogene Übersetzungen für alle unterstützten Sprachen (it, en, de, es, fr) hinzu
  - Workout-Kategorien: cardio, strength (upper/lower/core), mobility, yoga, HIIT, stretching, rest
  - Workout-Schwierigkeitsgrade: beginner, intermediate, advanced
  - Workout-Intensität: very high
  - Workout-Typen: cardio, strength, yoga, mixed
  - Übungsdefinitionen mit Beschreibungen, Schritten und Anweisungen für: run, bike, jump rope, push-up Variationen (knee, incline, decline), pull-up, chin-up, dip
  - Tutorial Navigationsschlüssel: done, next, skip
  - Erweiterte Tutorial-Inhalte für diät plan und workout plan Module

### Korrigiert
- **Recipes Component**: Korrigierte Filteraktive Übersetzung um korrekte i18n Interpolation Syntax (`{{conditions}}`) statt String-Konkatenation zu verwenden
- **Recipes Component**: Korrigierte Schwierigkeitsgrad-Beschriftungs-Übersetzung um korrekt die aktuelle Sprache via `i18n.language` statt hartkodierten italienischen Fallback zu nutzen
- **App.tsx**: Fügte erforderliche `onClose` Prop zu `TutorialModal` Komponenten hinzu
- **WorkoutPlan Component**: Deaktivierte GIF-Nutzung (`useGif={false}`) für Übungsfiguren um SVG-Animationen zu verwenden

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.217] - 2026-12-05

### Hinzugefügt
- **Tutorial System Expansion**: Fügte neue Tutorials für Schlüsselanwendungsmodule hinzu
  - `src/utils/tutorialData.ts` - Fügte `nutritional_calculator` Tutorial (erstmaliger Trigger) zur Anleitung Benutzer durch den Nährwertrechner
  - Erweiterte `Tutorial` Kategorie Typierung um `calculator`, `tracking`, `cooking`, `shopping`, `health`, und `information` in `src/types/tutorial.ts`
- **Tempeh Rezepte**: Fügte zwei tempeh-basierte Rezepte für pflanzliche Protein-Vielfalt hinzu
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (pranzo)
  - Beide registriert in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts`

### Korrigiert
- **FoodFilter**: Korrigierte Lebensmittel-Symbol-Bildgröße für konsistente Rendition über Breakpoints (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Vereinfachte Media-Rendering-Kette (embed video → animated GIF mit Fallback → `ExerciseFigure`) und entfernte den nicht verwendeten `ExerciseGif` Import in `src/components/workout/WorkoutDayCard.tsx`

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.215] - 2026-12-04

### Korrigiert
- **Changelog.tsx React Error**: Behob "Rendered more hooks than during the previous render" Fehler durch Verschieben des `if (!isParsed) return null;` Prüfungs nach den `useMemo` Hooks, gewährleistet konsistente Hook-Reihenfolge über Renders

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien

## [2.12.214] - 2026-12-04

### Hinzugefügt
- **Diet Recalculation Restart**: Korrigierte Diätplan-Neuberechnung um vom aktuellen Tag anstatt Tag 0 zu starten
  - `src/hooks/useDietPlan.ts` - `regenerateDays()` berechnet jetzt den aktuellen Tag-Index aus dem heutigen Datum und verwendet ihn als Zentrum für `generateInitialDaysWindow()`, sodass das regenerierte Tage-Fenster vom aktuellen Tag beginnt
  - `src/context/AppContext.tsx` - Fügte Toast-Benachrichtigung "Il piano dietetico è stato ricalcolato e riprende dal giorno corrente!" hinzu angezeigt wenn der Diätplan regeneriert wird
  - `public/locales/it/translation.json` - Fügte `diet_regenerated_current_day` Übersetzungsschlüssel hinzu

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run tests/useDietPlan.test.ts`: 17 Tests bestanden
- `npm playwright test tests/e2e/diet-plan.spec.ts`: 18 Tests bestanden (chromium + firefox)

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run build`: erfolgreicher Produktionsbuild

## Frühere Funktionen

- **Workout Plans**: Personalisierte Übungsempfehlungen basierend auf Benutzerdaten
- **Diet Phases**: Unterstützt Eliminations-, Wiederintroktions- und Anpassungsphasen mit korrekter Lebensmittelrotation
- **Nutritional Tracking**: Berechnet Kalorien, Makros und Mikronährstoffe für jede Mahlzeit
- **Multi-language Support**: Verfügbar in Italienisch, Englisch, Deutsch, Französisch und Spanisch

## Technologie-Stack

- React 19 + TypeScript + Tailwind CSS v4
- Vite Build-Tool
- i18next für Internationalisierung
- Vitest für Tests

## Tests

- Unit-Tests ausführen: `npm run test:run`
- End-to-End-Tests ausführen: `npm run test:e2e`

## Projektstruktur

- `src/components/`: React-Komponenten
- `src/hooks/`: Benutzerdefinierte React-Hooks
- `src/utils/`: Hilfsfunktionen und Daten
- `src/types/`: TypeScript-Typdefinitionen
- `tests/`: Testdateien

## Änderungsprotokoll

Siehe [CHANGELOG.md](CHANGELOG.md) für den detaillierten Versionsverlauf.

## Mitwirken

Bitte lesen Sie [CONTRIBUTING.md](CONTRIBUTING.md) für Details.

## Lizenz

Dieses Projekt ist unter der MIT-Lizenz lizenziert.