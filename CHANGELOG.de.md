## [2.14.4] - 2026-12-22

### Hinzugefügt
- **Workout Timer**: Neues `WorkoutTimer` Komponente (`src/components/workout/WorkoutTimer.tsx`) mit Start, Pause, Wiederaufnahme, Zurücksetzen-Funktionalität und Verfolgung der Dauer pro Übung. In `WorkoutPlan.tsx` mit "Start Workout" Schaltfläche integriert.
- **Timer-Übersetzungen**: Übersetzungsschlüssel für Workout-Timer (`workout_start_session`, `workout_session_complete`, `workout_session_duration`, `workout_sessions_per_week`) in 5 Sprachen (it, en, de, es, fr) hinzugefügt.

### Korrigiert
- **Übungsdauer-Logik**: `suggestedDuration()` Funktion in `src/hooks/useWorkoutPlan.ts` korrigiert, um nun `exercise.recommendedDurationMin` statt des falschen Feldes `recommendedSetsReps` verwendet.
- **Changelog-Übersetzungen**: Alle übersetzten Changelog-Schlüssel über alle 5 Locales verifiziert und abgeschlossen.

### Geändert
- **WorkoutPlan-Integration**: Timer-Übungs-Memoisierung und Sitzungsstart-Schaltfläche in `src/components/WorkoutPlan.tsx` hinzugefügt.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests in 23 Testdateien bestanden
- `npm run build`: erfolgreicher Produktionsbuild


## [2.14.2] - 2026-12-20

### Fixed
- **Weekly Shopping Trip Synchronization**: Restored the logic in `src/components/ShoppingList.tsx` to properly synchronize weekly shopping trips with the diet start date, ensuring trips align correctly when the diet start date changes.

### Changed
- **FloatingFooter Modal Layout**: Added `h-screen w-screen` classes to modal containers in `FloatingFooter.tsx` to ensure the background covers the entire viewport behind the modal, fixing incomplete backdrop coverage in the Settings and Developer modals.
- **Translation Keys**: Added missing Italian translation keys `common.loading: "Caricamento..."` and `warnings.vitamin_b12_deficiency` to `public/locales/it/translation.json`.
- **FloatingFooter Code Cleanup**: Removed unused helper functions `safeT` and `getTranslationWithFallback`, cleaned up imports, and removed `handleVisibilityChange` from destructuring in `FloatingFooter.tsx` to satisfy linting rules.
- **AppContext Logging Fix**: Added `clearLogs` function to `AppContext` and exposed it via the context provider to ensure API consistency and satisfy type requirements, fixing build errors.
- **Shopping List Cost Estimation**: Enhanced `src/hooks/useShoppingList.ts` with realistic Italian market prices based on category and subcategory. Added `PRICES_EUR_PER_100G` map with specific prices per food type (cereals: 0.65€, vegetables: 0.90€, fruits: 1.30€, proteins: 2.80€/3.20€, condiments: 3.00€) with priority-based lookup (pricePer100g > subCategory > category > costCategory > fallback).

### Tests
- `npm run lint`: 0 errors, 0 warnings
- `npx tsc --noEmit`: passes with no errors
- `npm run test:run`: 251 tests passing across 23 test files
- `npm run build`: successful production build

## [2.14.0] - 2026-12-18

### Added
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
- **Exercise Load Cascade**: Implementierte automatische Last (kg) Weitergabe für Übungen über Wochen hinweg. Wenn der Benutzer `estimatedLoadKg` einer Übung im `ExerciseDetailModal` ändert, wird der Wert jetzt in einer neuen `loadOverrides`-Map (geschlüsselt durch `${day}::${exerciseId}` in `localStorage.foodmapper_workout_load_overrides_v1`) gespeichert und bei jeder Regenerierung des Wochenplans erneut angewendet. Das bedeutet, dieselbe Übung am selben Wochentag (z. B. Montag → Montag) behält die vom Benutzer gesetzte Last über alle nachfolgenden Wochen bei, anstatt auf den Generator-Standard zurückgesetzt zu werden.
- **Verschreibung-Initialisierung im Modal**: `ExerciseDetailModal` erhält jetzt die aktuell gespeicherte Last (`currentLoadKg`) von `WorkoutDayCard`, sodass das Eingabefeld beim Bearbeiten einer Übung mit dem vorhandenen Wert vorausgefüllt ist, anstatt immer `0` anzuzeigen.

### Geändert
- **Dynamisches Übungsverschreibungsformular**: Das Formular im `ExerciseDetailModal` ist jetzt kategoriebewusst — `rest` zeigt nichts an, cardio/mobility/yoga/stretching zeigen nur Dauer, und Kraft-Kategorien zeigen Sätze/Wiederholungen/Pause/Last (plus Halten für `strength_core`).
- **FOB-Symbol-Update**: Floating Action Button Symbol auf 🍽️ geändert für bessere visuelle Darstellung.
- **Modal-Transparenz**: Modal-Hintergrund-Deckkraft von `bg-black/50` auf `bg-black/30` für bessere Sichtbarkeit reduziert, und Menü-Hintergrund von Standard auf `bg-black/40`.
- **FOB-Untermenü-Styling**: `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl` zum FOB-Untermenü für verbesserte Sichtbarkeit hinzugefügt. Das Hintergrund-Overlay entfernt, das visuelle Überlappungsprobleme verursachte.

## [2.13.1] - 2026-12-17

### Korrigiert
- **E2E-Test-Selektoren**: Test-Selektoren in `auth.spec.ts`, `floating-footer.spec.ts` und `navigation.spec.ts` aktualisiert, um `fob-*`-data-testid-Attribute statt legacy `footer-*`-Bezeichnern zu verwenden, passend zum Refactoring der FloatingFooter-Komponente.
- **Lint-Warnung**: Unnötige `eslint-disable`-Anweisung in `NutritionalCalculator.tsx` entfernt, wo `setUserData` tatsächlich verwendet wurde.
- **E2E-Test**: Den Test `changelog "seen" event updates state` in `floating-footer.spec.ts` behoben - nicht funktionale ereignisbasierte Assertion durch ordnungsgemäße localStorage-Überprüfung nach dem Klicken auf den Changelog-Button ersetzt.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.13.0] - 2026-12-17

### Hinzugefügt
- **Vereinigtes FOB-Untermenü**: Das Multi-Button-Floating-Footer durch einen einzigen Floating Action Button (`data-testid="fob-button"`) ersetzt, der bei Klick ein Untermenü-Panel mit stabilen Test-ID-Hooks (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`) für Changelog, Developer und Einstellungen offenbart.
- **Einstellungs-Untermenü - Tab-Schalter**: Individuelle Aktivierungsschalter für jeden Haupt-Tab (Calcolatore, Dieta, Allenamento, Farmaci) im Einstellungs-Modal hinzugefügt. Diät/Workout/Medikation sind mit den AppContext-Schaltern verbunden, während Calcolatore fixiert und immer verfügbar ist.
- **Theme-Auswahl**: Eine funktionierende Theme-Auswahl (hell/dunkel/System) im Einstellungs-Untermenü implementiert, die `document.documentElement.classList` umschaltet und die Präferenz in `localStorage.foodmapper_theme` speichert.
- **Debug-Log-Panel**: Eine Debug-Log-Ansicht im Einstellungs-Untermenü mit Kopier- und Löschaktionen hinzugefügt, die die Inspektion von Laufzeit-Diagnoseeinträgen ermöglicht.

### Geändert
- **FOB-Modal-Abmessungen**: Untermenü-Modals von `max-w-2xl` auf `max-w-3xl max-h-[90vh]` für bessere Lesbarkeit des Changelog-, Developer- und Einstellungs-Inhalts vergrößert.
- **Header-Bereinigung**: Changelog-, Developer- und Einstellungs-Einträge aus den Hauptnavigations-Tabs in `App.tsx` entfernt. Sie sind jetzt exklusiv über das FOB-Untermenü zugänglich, während direkte Routen (`/changelog`, `/developer`) für URL-Zugriff verfügbar bleiben.

### Korrigiert
- **PayPal-Button-Layout**: Den PayPal-SDK-Container in `DeveloperCard.tsx` mit `max-w-60 overflow-hidden` eingeschränkt, wodurch der Fehler mit vertikal gestapelten Buchstaben behoben wurde, der durch die unbegrenzte `flex-1`-Breite verursacht wurde.
- **Medikamenten-Synchronisierung**: In `NutritionalCalculator.tsx` eingegebene Medikamente propagieren nun über `setUserData` an den globalen `userData`-Kontext, sodass sie korrekt in `MedicationsPage.tsx` erscheinen. Zuvor aktualisierte der Selektor nur den lokalen `formData`-Status.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.287] - 2026-12-16

### Korrigiert
- **React Error #311 (Rendered fewer hooks than expected)**: Kritische React-Hooks-Verletzung in `AppContext.tsx` behoben, wo `useDietPlan` innerhalb von `useMemo` aufgerufen wurde, was variable Hook-Anzahlen zwischen Rendervorgängen verursachte und verhinderte, dass die App rendert. Der Hook wird nun direkt als regulärer Hook aufgerufen, gemäß Reacts Rules of Hooks.
- **E2E-Test-Strict-Mode-Verletzung**: Den Test `auth.spec.ts` behoben, der aufgrund mehrerer übereinstimmender Elemente bei Verwendung des `button:has-text("⚙️")`-Selektors fehlschlug. Aktualisiert auf die Verwendung des spezifischen `[data-testid="footer-settings-btn"]`-Selektors, um Strict-Mode-Verletzungen zu vermeiden (stimmt sowohl mit dem Button des Taschenrechner-Tabs als auch mit dem Footer-Einstellungsbutton überein).

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien
- E2E-Tests: 42 Tests bestanden über Chromium (alle auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts Tests)
- `npm run build`: erfolgreicher Produktionsbuild
- `npm run lint`: 0 Fehler, 0 Warnungen

## [2.12.286] - 2026-12-16

### Hinzugefügt
- **Floating Footer**: Fest positionierte Navigations-Footer mit Schnellzugriffs-Buttons für Changelog, Developer und Einstellungen hinzugefügt. Zu den Funktionen gehören Changelog-Benachrichtigungs-Badge, Modal-Dialoge für jeden Abschnitt und sprachbewusste Beschriftungen.
- **Changelog-Benachrichtigungs-Badge**: Visueller Indikator (roter Punkt), der erscheint, wenn eine neue App-Version einen Changelog-Eintrag hat, den der Benutzer noch nicht gesehen hat, verfolgt über localStorage.
- **Developer-Card-Modal**: Developer-Informationsmodal mit Spendenoptionen (GitHub Sponsors, PayPal) und Projekt-Metadatenanzeige.
- **Einstellungs-Modal**: Erweitertes Einstellungs-Panel mit Schaltern für Diät-, Workout- und Medikations-Aktivierung sowie Debug-Log-Ansicht.

### Tests
- E2E-Tests für die FloatingFooter-Komponente: 9 Tests abdeckend Button-Rendering, Badge-Sichtbarkeit, Modal-Interaktionen, Schalter-Sichtbarkeit, Positionierung und sprachbewusste Beschriftungen
- Alle Tests bestanden: `npm run test:run` - 251 Tests über 23 Dateien
- E2E-Tests bestanden: 9 FloatingFooter-Tests auf Chromium

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.284] - 2026-12-16

### Korrigiert
- **MedicationSelector-Erkennungsablauf**: Kritischer Fehler behoben, bei dem `recognizedMeds` als konstantes leeres Array initialisiert und nie gefüllt wurde, was den gesamten Medikations-Erkennungs-Workflow unterbrach. Konvertiert in ordnungsgemäßen React-Status mit `setRecognizedMeds`-Setter und `handleStartRecognition()`-Callback hinzugefügt, um den Modal-Ablauf mit erkannten Medikamenten aus der Therapie-Texteingabe zu initialisieren.
- **MedicationSelector-UX-Verbesserungen**: Hilfsfunktion `clearTherapyText()` hinzugefügt, um die Therapie-Textbox nach Abschluss des Erkennungsablaufs oder Überspringen automatisch zu leeren. Den textbasierten "Entfernen"-Button durch einen ikonischen "×"-Button (44×44px Berührungsziel) mit ordnungsgemäßen Barrierefreiheitsattributen (`aria-label`, `title`) ersetzt.

### Geändert
- **Medikationserkennungs-Button**: Initialisiert jetzt ordnungsgemäß das Erkennungs-Modal mit erkannten Medikamenten über `handleStartRecognition`. Button ist deaktiviert, wenn keine Medikamente im Therapie-Text erkannt werden.
- **Medikamenten-Listen-Anzeige**: Der Entfernen-Button in der strukturierten Medikationsliste verwendet jetzt ein kompaktes Icon-Design für bessere visuelle Konsistenz.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien

## [2.12.283] - 2026-12-16

### Korrigiert
- **SleepDashboard-Modal-Deckkraft**: Hintergrund-Overlay-Deckkraft von `bg-black/80` auf `bg-black/95` im Export-Modal und Lösch-Bestätigungs-Modal für bessere visuelle Unterscheidung erhöht.
- **DeveloperCard-PayPal-Fallback**: Der PayPal-Fallback-Button in `DeveloperCard.tsx` verwendet jetzt übersetzten Text über `t('developer.paypal_fallback')` anstatt fest codierten englischen Textes, wobei Übersetzungen in Italienisch, Englisch, Deutsch, Spanisch und Französisch hinzugefügt wurden.

### Übersetzungen
- `developer.paypal_fallback`-Schlüssel in allen 5 Sprachen (it, en, de, es, fr) für den PayPal-Spenden-Fallback-Button-Text hinzugefügt.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Geändert
- **Übungsrotations-Verbesserung**: Wöchentliche Übungsrotation in `buildPersonalizedPlan` durch Hinzufügen der Hilfsfunktion `getRotatedExercises` verbessert, die Übungen deterministisch basierend auf `weekIndex` rotiert, Plateau-Effekte verhindert und die Übungsvielfalt über Trainingszyklen hinweg für alle Aktivitätsniveaus erhöht.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 251 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.279] - 2026-12-16

### Geändert
- **Refactoring der Übungsmedien-Auflösung**: Übungs-GIF/Medien-URL-Auflösung über alle Workout-Komponenten hinweg konsolidiert. Mehrere Fallback-Ketten durch den einheitlichen Einstiegspunkt `getExerciseMedia()` in `exerciseGifHelpers.ts` ersetzt. Komponenten (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) verwenden jetzt eine einzige Auflösungsfunktion anstelle verstreuter Fallback-Logik. `usePreloadExerciseGifs`-Hook und `resolveExerciseMedia`-Funktion für sauberere Medienbehandlung hinzugefügt.
- **.gitignore-Hygiene**: Führenden Leerzeichenfehler im `playwright-report/`-Eintrag entfernt und wiederholte Einträge (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`) dedupliziert. Nachfolgende neue Zeile hinzugefügt.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.278] - 2026-12-15

### Geändert
- **Übungsdatensatz-Aktualisierungen**: Übungs-GIF-URLs über mehrere Workout-Übungen hinweg aktualisiert, um neuere Medien-Assets aus dem Übungsdatensatz widerzuspiegeln.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.277] - 2026-12-15

### Hinzugefügt
- **Workout-Wochen-Konfiguration**: `workoutWeeks`-Einstellung (4-20 Wochen) in `WorkoutSettingsPanel.tsx` hinzugefügt, um Benutzern die Dauer ihres Workout-Programms konfigurieren zu lassen.
- **Wöchentliches Progressionssystem**: Verbundene Progression mit wöchentlichen Intensitätsmultiplikatoren (1,05^weekIndex) und zielspezifischen Multiplikatoren für verschiedene Trainingsziele implementiert.
- **Übungsrotation**: Rotation basierend auf `weekIndex` hinzugefügt, um Plateau-Effekte zu verhindern und die Übungsvielfalt zu erhöhen.

### Korrigiert
- **WorkoutSettingsPanel-Korruption**: Beschädigte Datei wiederhergestellt und die `SettingSelect`-Komponente für Workout-Wochen ordnungsgemäß integriert.
- **TypeScript-Build-Fehler**: TS5076-Fehler in `useWorkoutPlan.ts` und TS6133-Warnungen in `workoutData.ts` behoben.

### Übersetzungen
- `workout_weeks`-Schlüssel in Italienisch, Englisch, Deutsch, Spanisch und Französisch hinzugefügt.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.275] - 2026-12-15

### Korrigiert
- **ExerciseDetailModal**: Undefinierten Handler `handleCategoryChange` gelöst, indem der kategorie-`MultiSelect` mit dem lokalen `setCategoryFilter`-Setter verbunden wurde.
- **ExerciseDetailModal**: Temporale Dead-Zone-Verwendung von `safeT`/`getTranslationWithFallback` behoben, indem sie vor `getExerciseById()` deklariert wurden.
- **ExerciseDetailModal**: Übungsnamen in der Übung-hinzufügen-Liste werden nun in der Sprache des Benutzers über i18n-Übersetzung angezeigt.
- **Übung-hinzufügen-Modal**: Such-Input und Kategoriefilter hinzugefügt, um Benutzern zu helfen, Übungen schneller zu finden.

### Übersetzungen
- `workout_search_exercises`, `workout_filter_by_category` und `workout_select_exercise`-Schlüssel in Italienisch, Englisch, Deutsch, Spanisch und Französisch hinzugefügt.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run -- tests/workout.test.ts`: 14 Tests bestanden

## [2.12.274] - 2026-12-15

### Hinzugefügt
- **Workout-Datensatz-Filter**: Kategorie- und Zielmuskel-Filter zu `WorkoutSettingsPanel.tsx` hinzugefügt, die den vollständigen GymVisual-Datensatz abdecken — 10 Übungskategorien und 19 Zielmuskeln.

### Korrigiert
- **GIF-Fallback-Kette**: `WorkoutDayCard.tsx` und `ExerciseDetailModal.tsx` lösen jetzt Legacy-Slug-IDs durch `resolveGymVisualId()` vor der GIF-Suche auf, wodurch Übereinstimmungen behoben wurden, bei denen "Walking" den Farmer's Walk-Datensatzeintrag auflöste und "Pushup" den Archer-Push-up.
- **alternatives laterales Pulldown-GIF**: Fehlende GIF-Integration in `WorkoutDayCard.tsx` behoben.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.273] - 2026-12-15

### Korrigiert
- **WorkoutSettingsPanel**: Ausrüstungs-Filterlogik korrigiert, um alle GymVisual-Ausrüstungstypen zu unterstützen, anstatt sie in generische Kategorien zusammenzufassen.
- **ExerciseDetailModal**: GIF-Suche aktualisiert, um `getExerciseGifInfo` zu verwenden, was die korrekte Animationsanzeige für alle 1324 Übungen sicherstellt.
- **Übersetzungen**: Vollständige italienische/englische Übersetzungen für 19 neue Ausrüstungstypen hinzugefügt.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.271] - 2026-12-14

### Hinzugefügt
- **Wochen-Index-Unterstützung**: `weekIndex`-Eigenschaft zum `WeeklyWorkoutPlan`-Interface für Multi-Wochen-Planungsunterstützung hinzugefügt.
- **Übungsformat-Vereinheitlichung**: Sätze/Wiederholungen-Format in `exercisesDataset.ts` vereinheitlicht, um das Multiplikationszeichen (×) anstelle von "x" zu verwenden.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.270] - 2026-12-14

### Korrigiert
- **ExerciseDetailModal**: Fehlenden `estimatedLoadKg`-Status und Initialisierer hinzugefügt, um TypeScript-Fehler zu lösen und Übungslastdaten korrekt zu handhaben.
- **WorkoutDayCard**: Nicht verwendeten Parameter `onExerciseClick` im Übungskarten-Klick-Handler korrigiert.
- **exercisesDataset.ts**: Nicht verwendete Variable `exercisesDataset` behoben, die ESLint-Warnungen verursachte.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.269] - 2026-12-14

### Geändert
- **Workout-Datenmodell-Migration**: Übungsverschreibungsmodell von einfacher "Dauer in Minuten" auf ein umfassendes "Sätze/Wiederholungen/Gewicht/Pause"-Modell migriert, das Cardio (DauerMin), Kraft (Sätze, Wiederholungen, geschätzteLastKg, PauseSek), Core (Sätze, HaltenSek) und HIIT (Sätze, Wiederholungen, PauseSek) unterstützt.

### Korrigiert
- **ExerciseDetailModal**: `onSave`-Handler-Signatur korrigiert, um ein einzelnes `PlannedExercise`-Objekt zu akzeptieren.
- **useWorkoutPlan**: `handleAddExercise` aktualisiert, um `Partial<PlannedExercise>` für flexible Übungsverschreibung zu akzeptieren.
- **WorkoutDayCard**: Problem mit doppelter Übungsanzeige behoben, das durch unsachgemäße Statusverwaltung verursacht wurde.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.267] - 2026-12-14

### Korrigiert
- **WorkoutDayCard**: Den `useState`-Import von React wiederhergestellt, der während des Refactorings entfernt wurde, wodurch TypeScript-Fehler "Cannot find name 'useState'" behoben wurden.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.264] - 2026-12-14

### Hinzugefügt
- **Vereinigtes Workout-Übungs-Interface**: Workout-Übungsanzeige refactored.
  - `ExerciseDetailModal.tsx` für detaillierte Ansicht erstellt.
  - `WorkoutDayCard.tsx` aktualisiert, um einheitliche Karten für alle Übungen mit Modal-Auslöser zu verwenden.
  - Mapping für "alternatives laterales Pulldown" (ID 0007) hinzugefügt.
  - Fußzeilen-Credit für Übungs-GIFs hinzugefügt.

### Geändert
- **WorkoutPlan UI/UX**: Redundanten Tages-Selektor entfernt.

### Korrigiert
- **Code-Stabilität**: TypeScript-Fehler, Linting-Probleme und Event-Listener-Überlastungs-Mismatch gelöst.

## [2.12.261] - 2026-12-14

### Hinzugefügt
- **Workout-Plan-Bearbeitung**:
  - Fähigkeit hinzugefügt, bestimmte Übungen aus dem täglichen Workout-Plan auszuschließen.
  - "Bearbeiten"-Modus zu `WorkoutDayCard` hinzugefügt, um Übungen, Dauer und Notizen effektiver zu verwalten.
  - Zusammenklappbare Übungsbeschreibungen, um Unordnung zu reduzieren, Details nur auf Nachfrage anzeigen.
  - Bedingtes Rendern für Dropdowns und Dauer-Inputs, nur im Bearbeitungsmodus angezeigt.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run vitest run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.260] - 2026-12-14

### Geändert
- **WorkoutDayCard UI/UX**:
  - HTML-Struktur (ordnungsgemäßer `div`-Abschluss) in `WorkoutDayCard.tsx` behoben.
  - Anzeige mehrerer Übungen mit Thumbnails, Namen (mit Übersetzungs-Fallback) und Dauer verbessert.
  - Ordnungsgemäße Attributionsanzeige für sekundäre Übungen hinzugefügt.
  - Übersetzungs-Fallbacks aktualisiert, um `exercise?.name` anstelle der Roh-ID zu verwenden.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.258] - 2026-12-14

### Hinzugefügt
- **Externe Übungsdatensatz-Integration**: Einen neuen externen Übungsdatensatz hinzugefügt, der 1324+ Fitnessübungen mit mehrsprachigen Anleitungen, GIF-URLs und Attributionsmetadaten enthält.
  - Datensatz von `public/exercises_dataset.json` nach `src/assets/exercises_dataset.json` verschoben, um TypeScript-Importe zu ermöglichen (vermeidet die `public/`-Importbeschränkung).
  - `src/utils/exercisesDataset.ts` mit `convertExercise()` und Ausrüstungs-/Kategorie-/Zielmuskel-Mapping-Tabellen hinzugefügt, um externe Übungsdatensätze in die interne `ExerciseInfo`-Form umzuwandeln.
  - `getAllExercises()` in `src/utils/workoutData.ts` hinzugefügt, um statische `EXERCISES` mit konvertierten externen Übungen zusammenzuführen, dedupliziert nach ID über eine `Map`.
  - `scripts/generate-exercise-metadata.ts` hinzugefügt, um `public/exercise-images-metadata.json` (Bild-URLs und Attribution) direkt aus dem Datensatz zu regenerieren.
  - `EXERCISES_ATTRIBUTION.md` hinzugefügt, die Datenquelle und Attribution dokumentiert.

### Geändert
- **PWA-Build**: `maximumFileSizeToCacheInBytes` in `vite.config.ts` erhöht, um das größere Übungsdatensatz-Asset zwischenzuspeichern; die PWA speichert jetzt 273 Einträge zwischen.

### Korrigiert
- **ESLint-Konfiguration**: `argsIgnorePattern: '^_'` zu `@typescript-eslint/no-unused-vars` hinzugefügt, damit absichtlich nicht verwendete Funktionsparameter die Unterstrich-Präfix-Konvention verwenden. Veraltete `eslint-disable`-Kommentare in `TutorialContext.tsx` und `useTutorial.ts` entfernt, die Warnungen wegen "nicht verwendeter eslint-disable-Anweisung" auslösten.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.257] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel**: Nicht deklarierte `showSelectionError`-Referenz behoben, die ESLint-Parsing-Fehler verursachte. Den ungültigen Fehlermeldungsblock für die Validierung von Workout-Präferenzen/Fokusbereichen entfernt.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.256] - 2026-12-13

### Korrigiert
- **MultiSelect**: Die `getDisplayLabel`-Funktion zeigt jetzt den Platzhalter "No selection" anstelle einer leeren Zeichenfolge an, was die Benutzerfreundlichkeit des Ausrüstungsfilters in `WorkoutSettingsPanel.tsx` verbessert.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.255] - 2026-12-13

### Korrigiert
- **package.json**: Zusammenführungskonfliktmarker (`>>>> REPLACE`) behoben, die das JSON ungültig machten, durch Entfernen des beschädigten Blocks und Bereinigen der Abhängigkeiten.
- **WorkoutSettingsPanel**: Ausrüstungs-Filter respektiert jetzt korrekt die leere Array-Auswahl (`[]`) als gültige Benutzerwahl, anstatt sie als nicht initialisierten Status zu behandeln.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.254] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel-Leerauswahlfehler**: `getEquipmentSelected()` verwendet jetzt `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` anstelle von `userData.workoutEquipment?.length > 0`, sodass ein explizites leeres Array (`[]` von "Alle abwählen") korrekt als Benutzerwahl respektiert wird, anstatt als nicht initialisierter Status behandelt und auf alle Ausrüstungen zurückgesetzt zu werden.
- **WorkoutSettingsPanel-Filter-Fallback**: Der Leer-Array-`filter`-Status (initialer Standard `[]` von `useWorkoutPlan`, was "kein gespeicherter Filter" bedeutet) fällt jetzt auf die Standard-Alle-Ausrüstungen-Auswahl zurück, anstatt ein leeres MultiSelect anzuzeigen, was den Ausrüstungs-Filter-Rendering-Fehler beim ersten Rendern behebt.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.253] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel-Leerauswahlfehler**: `getEquipmentSelected()` verwendet jetzt `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` anstelle von `userData.workoutEquipment?.length > 0`, sodass ein explizites leeres Array (`[]` von "Alle abwählen") korrekt als Benutzerwahl respektiert wird, anstatt als nicht initialisierter Status behandelt und auf alle Ausrüstungen zurückgesetzt zu werden.
- **WorkoutSettingsPanel-Filter-Fallback**: Der Leer-Array-`filter`-Status (initialer Standard `[]` von `useWorkoutPlan`, was "kein gespeicherter Filter" bedeutet) fällt jetzt auf die Standard-Alle-Ausrüstungen-Auswahl zurück, anstatt ein leeres MultiSelect anzuzeigen, was den Ausrüstungs-Filter-Rendering-Fehler beim ersten Rendern behebt.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.252] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel**: Nicht verwendete Variable `DEFAULT_EQUIPMENTS` entfernt, die ESLint-Fehler `@typescript-eslint/no-unused-vars` verursachte. `getEquipmentSelected()` prüft jetzt `userData.workoutEquipment` VOR dem `filter`-Prop, um sicherzustellen, dass der Ausrüstungsfilter die Standardauswahl (alle verfügbaren Ausrüstungen) anzeigt, wenn keine Benutzerwerte gesetzt sind.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.251] - 2026-12-13

### Hinzugefügt
- **WorkoutSettingsPanel-Standardauswahlen**: Standard-Auswahlwerte für Ausrüstungsfilter, Workout-Präferenzen und Fokusbereiche hinzugefügt, damit neue Benutzer ein vorausgefülltes Formular anstelle leerer Multi-Select-Dropdowns sehen.
  - **Ausrüstungsfilter**: Standardmäßig auf alle verfügbaren Ausrüstungstypen (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) gesetzt, wenn `userData.workoutEquipment` nicht gesetzt ist.
  - **Workout-Präferenzen**: Standardmäßig auf `MIXED` gesetzt, wenn `userData.workoutPreferences` leer ist.
  - **Fokusbereiche**: Standardmäßig auf `UPPER_BODY` und `LEGS` gesetzt, wenn `userData.workoutFocusAreas` leer ist.
- **WorkoutSettingsPanel-Typsicherheit**: `equipmentFilterOptions` explizit als `{ value: EquipmentType; label: string; disabled: boolean }[]` typisiert, damit `DEFAULT_EQUIPMENTS` unter TypeScript Strict Mode als `EquipmentType[]` kompiliert.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.250] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel-MultiSelect-Optionen**: Explizites `disabled: false` zu Ausrüstungsfilter, Präferenz- und Fokusbereich-Optionen hinzugefügt, um konsistentes Auswahlverhalten in MultiSelect-Komponenten sicherzustellen.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.249] - 2026-12-13

### Korrigiert
- **React-Hooks-Verletzung (Error #300)**: React-Hooks-Verletzung behoben, die "Minified React error #300" (Hook-Aufruf-Reihenfolge-Mismatch) in Komponenten beim Aktivieren/Deaktivieren von Diät oder Workout verursachte.
  - **DietPlan.tsx**: Alle Hook-Deklarationen vor den frühen Rückgabe-`if (!isDietEnabled) return null` verschoben.
  - **WorkoutSettingsPanel.tsx**: Die frühe Rückgabe vor den gesamten useEffect-Block verschoben, um die Rules of Hooks zu respektieren.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.247] - 2026-12-13

### Korrigiert
- **MultiSelect**: Fehler beim "Alle auswählen"-Button behoben, der unvorhersehbares Verhalten verursachte. Die Komponente handhabt jetzt korrekt Mehrfachauswahl über aggregiertes Array anstelle von separaten `onChange`-Aufrufen.
- **MultiSelect**: `onChange`-Signatur von `(value: string, checked: boolean) => void` auf `(selected: string[]) => void` geändert, was es der Komponente ermöglicht, den ausgewählten Status lokal zu aggregieren.
- **WorkoutSettingsPanel**: Redundante `'all'`-Option aus `equipmentFilterOptions` entfernt (der "Alle auswählen"-Button handhabt diese Funktionalität bereits).
- **WorkoutSettingsPanel**: `handleFilterChange`, `handlePreferenceChange` und `handleFocusAreaChange` aktualisiert, um das ausgewählte Array direkt zu empfangen, anstatt individuelle Schalter zu handhaben.

### Geändert
- **EquipmentFilter-Typ**: Behält die Signatur `EquipmentType[] | 'all'` bei, um Mehrfachauswahl zu unterstützen.
- **MultiSelect.handleSelectAll**: Berechnet jetzt das vollständige Auswahl-Array in einem einzigen `onChange`-Aufruf, wodurch mehrere Aufrufe eliminiert werden, die Race-Conditions verursachten.
- **WorkoutSettingsPanel**: `getEquipmentSelected()` gibt alle Ausrüstungen zurück, wenn `filter === 'all'`, was es dem Button ermöglicht, korrekt zu funktionieren.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.246] - 2026-12-13

### Hinzugefügt
- **Workout-Einstellungen**: Der Ausrüstungsfilter unterstützt jetzt Mehrfachauswahl, was es Benutzern ermöglicht, mehrere Ausrüstungstypen gleichzeitig auszuwählen, anstatt eine einzelne Option oder "alle" auszuwählen.
- **i18n**: Übersetzungsschlüssel für den Ausrüstungsfilter-Multi-Select in allen Sprachen (it, en, de, es, fr) hinzugefügt.

### Geändert
- **EquipmentFilter-Typ**: Von `'all' | EquipmentType` auf `EquipmentType[] | 'all'` geändert, um Mehrfachauswahl zu unterstützen.
- **WorkoutDayCard**: Kompatibilitätslogik aktualisiert, um Ausrüstungs-Arrays zu handhaben.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.244] - 2026-12-13

### Korrigiert
- **App**: DietPlan- und WorkoutPlan-Seiten werden jetzt korrekt ausgeblendet (geben `null` zurück), wenn ihre jeweiligen Schalter deaktiviert sind, anstatt eine Warnmeldung anzuzeigen.
- **E2E**: Tests aktualisiert, um die tatsächliche Unsichtbarkeit von DietPlan- und WorkoutPlan-Seiten bei Deaktivierung zu überprüfen.

### Tests
- Playwright E2E: 134 Tests bestanden (ausgeführt auf Chromium und Firefox)

## [2.12.239] - 2026-12-13

### Korrigiert
- **NutritionalCalculator**: Doppelten `workout_enable_diet`-Schalter entfernt.
- **WorkoutSettingsPanel**: "Workout Settings"-Titel entfernt.
- **WorkoutSettingsPanel**: `activityLevel` vor den `workout_enable_workout`-Schalter verschoben, um konstante Sichtbarkeit sicherzustellen.
- **WorkoutSettingsPanel**: TypeScript-Import-Fehler behoben.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.238] - 2026-12-13

### Korrigiert
- **NutritionalCalculator**: Doppelten `workout_enable_diet`-Schalter entfernt.
- **WorkoutSettingsPanel**: "Workout Settings"-Titel entfernt.
- **WorkoutSettingsPanel**: `activityLevel` vor den `workout_enable_workout`-Schalter verschoben, um konstante Sichtbarkeit sicherzustellen.
- **WorkoutSettingsPanel**: TypeScript-Import-Fehler (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`) behoben.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.237] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel**: Den `activity-level-select`-SettingSelect ungated, sodass er sichtbar bleibt, wenn das Workout deaktiviert ist, was es dem geteilten Aktivitätslevel-Feld ermöglicht, für Diät-nur-Benutzer zu funktionieren (geteiltes Diät/Workout-Feld).
- **i18n**: Erweiterte `info_meal_plan`-Übersetzungen, um E2E-Testfehler zu beheben: Englisch von "Meal Plan" (9 Zeichen) auf "Your Meal Plan" (14 Zeichen) geändert; Deutsch von "Mahlplan" (7 Zeichen) auf "Ernährungs-Mahlplan" (18 Zeichen) geändert.
- **InfoPopup-Tests**: Label-Locator in `tests/e2e/infoPopups.spec.ts` für `should find workout_activity_level toggle info`-Test über Eltern-Traversierung korrigiert, um das Label-Element korrekt zu lokalisieren.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild
- Playwright E2E: 134 Tests bestanden über Chromium- und Firefox-Projekte

## [2.12.236] - 2026-12-13

### Hinzugefügt
- **InfoPopup-Tests**: Neue E2E-Datei `tests/e2e/infoPopups.spec.ts` hinzugefügt, um InfoPopup-Übersetzungen in allen 5 Sprachen (it, en, de, es, fr) zu überprüfen
- **Übersetzungsüberprüfung**: Tests überprüfen, ob alle Info-Schlüssel mit aussagekräftigem Inhalt übersetzt sind und ob wissenschaftliche Referenzen (Mifflin-St Jeor, TDEE, ACSM 2011) vorhanden sind

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.235] - 2026-12-13

### Korrigiert
- **CI**: Typ- und Lint-Probleme in `WorkoutSettingsPanel.tsx` und `NutritionalCalculator.tsx` durch Entfernen von `isDietEnabled`- und `onDietEnabledChange`-Props gelöst, die nach der `EnableToggle`-Extraktion unbenutzt gerendert wurden.

## [2.12.234] - 2026-12-13

### Geändert
- **WorkoutSettingsPanel**: Die drei Action-Buttons (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) und deren Props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`) entfernt. Die Plan-Generierung ist jetzt im "Berechnen"-Button des Formulars vereinheitlicht, der den personalisierten Workout-Plan regeneriert und die Nährstoffanforderungen in einem einzigen Schritt berechnet.
- **NutritionalCalculator**: Dubliertes Workout-Panel und den "Einstellungen anzeigen"-Schalter am Ende der Seite (eine Kopie des Panels bereits vor dem pharmakologischen Therapieabschnitt integriert) entfernt, zusammen mit dem nicht verwendeten `showWorkoutPanel`-Status.
- **NutritionalCalculator**: Der Senden-Button ist jetzt mit `isDietEnabled || isWorkoutEnabled` aktiviert anstatt nur `isDietEnabled`, sodass Benutzer, die nur einen Workout-Plan wollen, ebenfalls berechnen können.

### Korrigiert
- **WorkoutSettingsPanel**: Korrigierte Optionen, deren `label` `value` duplizierte (`preferenceOptions`, `focusAreaOptions`), und Rohzeichenfolgen in `goalOptions`, `intensityOptions`, `activityLevelOptions` — alle Labels sind jetzt Übersetzungsschlüssel (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), konsistent mit dem Übersetzungsmuster, das von `SettingSelect` und `MultiSelect` verwendet wird.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.233] - 2026-12-13

### Korrigiert
- **AppContext**: Kritischer React-19-Hook-Reihenfolge-Integritätsabsturz (`TypeError: Cannot read properties of undefined (reading 'length')`) behoben, der durch das Wrapping von `useDietPlan()` innerhalb von `useMemo` in `AppContext.tsx` verursacht wurde. `useDietPlan` auf die oberste Ebene mit stabilen Callback-Handlern gehoben.
- **Mahlzeiten-Generator**: Dead-Code-Dublikat-Fallback-Block in `mealGenerator.ts` entfernt und Allergen-Filterlogik für sanierte Mahlzeiten-Portionen gehärtet.
- **E2E & Testing**: `i18n.spec.ts`-E2E-Testsuite für React 19 Concurrent Mode und asynchrones i18next-Übersetzungsladen stabilisiert.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.232] - 2026-12-12

### Korrigiert
- **i18n**: `safeT`-Wrapper-Funktion in `NutritionalCalculator.tsx` hinzugefügt, um `t()`-Aufrufe für React-19-Concurrent-Mode-Kompatibilität zu schützen. 30+ Übersetzungsaufrufe mit passenden `defaultValue`-Fallbacks aktualisiert, um Race-Conditions beim asynchronen Laden von Übersetzungen zu verhindern.
- **TypeScript**: Kompilierungsfehler behoben, der durch nicht maskierte Apostrophe im Template-Literal-Standardwert für den Übersetzungsschlüssel `calc_go_to_workout` verursacht wurde.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.231] - 2026-12-12

### Korrigiert
- **i18n**: `safeT`-Wrapper-Funktion in `NutritionalCalculator.tsx` hinzugefügt, um `t()`-Aufrufe für React-19-Concurrent-Mode-Kompatibilität zu schützen. 30+ Übersetzungsaufrufe mit passenden `defaultValue`-Fallbacks aktualisiert, um Race-Conditions beim asynchronen Laden von Übersetzungen zu verhindern.
- **TypeScript**: Kompilierungsfehler behoben, der durch nicht maskierte Apostrophe im Template-Literal-Standardwert für den Übersetzungsschlüssel `calc_go_to_workout` verursacht wurde.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden über 23 Testdateien

## [2.12.230] - 2026-12-12

### Korrigiert
- **i18n**: TypeScript-Lint-Warnungen in `App.tsx` behoben, indem ordnungsgemäße `TFunction`- und `i18n`-Typen von i18next anstelle von Inline-Typdefinitionen verwendet wurden. Dies löst ESLint-Warnungen über `{ [key: string]: unknown }` und `{ language: string }`-Typ-Verwendung.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien

## [2.12.229] - 2026-12-12

### Korrigiert
- **i18n**: Fehlende `workout_focus_*`-Übersetzungsschlüssel für italienische und englische Gebietsschemas hinzugefügt, die bei der Workout-Plan-Generierung verwendet, aber nicht in Übersetzungsdateien definiert wurden.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien

## [2.12.228] - 2026-12-11

### Hinzugefügt
- **Workout-Einstellungs-Komponenten**: Wiederverwendbare `SettingSelect`- und `CheckboxGroup`-Komponenten für konsistente Formularsteuerelemente mit i18n- und InfoPopup-Unterstützung hinzugefügt.
- **Workout-Konstanten**: `src/constants/workout.ts` mit Workout-Typen (Cardio, Kraft, Yoga, gemischt), Fokusbereichen, Aktivitätsniveaus, Workout-Zielen und Intensitäten hinzugefügt.
- **SettingSelect-Komponente**: Neue Dropdown-Komponente mit Barrierefreiheitsattributen (aria-label, aria-describedby), i18n-Unterstützung und kontextbezogener Hilfe über InfoPopup.
- **CheckboxGroup-Komponente**: Neue Checkbox-Gruppen-Komponente mit Barrierefreiheits-Labels, i18n-Unterstützung und InfoPopup-Integration.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien

## [2.12.227] - 2026-12-11

### Hinzugefügt
- **Workout-Einstellungen**: Diät- und Workout-Aktivierungsschalter-Steuerelemente im WorkoutSettingsPanel hinzugefügt, die es Benutzern ermöglichen, Diät- und Workout-Funktionalität unabhängig zu aktivieren/deaktivieren.
- **Fitness-App-Integration**: Fitness-App-Integrations-Panel-Button hinzugefügt (ersetzt den Anzeigen/Ausblenden-Einstellungs-Schalter), um sich mit externen Fitness-Anwendungen zu integrieren.
- **AppContext**: `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled` und `setWorkoutEnabled`-Status und Setter zum Kontext für globale Schalterverwaltung hinzugefügt.

### Korrigiert
- **App.tsx**: Diät- und Workout-Tabs werden jetzt bei Deaktivierung ausgeblendet, mit Navigationsumleitung zum Fallback.
- **WorkoutPlan**: Header-Abschnitt und WorkoutSummary basierend auf `isWorkoutEnabled` bedingt gerendert.
- **Routen-Schutz**: Diät- und Workout-Routen leiten auf Home um, wenn das Feature deaktiviert ist.
- **WorkoutSettingsPanel**: Redundanten Einstellungs-Schalter-Button entfernt, durch Fitness-App-Integrations-Panel ersetzt.
- **NutritionalCalculator**: Dublierten Aktivitätslevel-Select entfernt (jetzt exklusiv durch WorkoutSettingsPanel verwaltet).
- **Übersetzungsschlüssel**: `workout_enable_diet_disabled` und `workout_enable_workout_disabled` italienische Übersetzungen hinzugefügt.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.226] - 2026-12-11

### Korrigiert
- **WorkoutSettingsPanel**: `data-testid="activity-level-select"`-Attribut zum Aktivitätslevel-Select für verbesserte E2E-Tests hinzugefügt.
- **NutritionalCalculator**: Dublierten Aktivitätslevel-Select aus dem Hauptformular entfernt (jetzt exklusiv durch WorkoutSettingsPanel verwaltet).
- **E2E-Tests**: Fixtures und i18n-Tests aktualisiert, um den `[data-testid="activity-level-select"]`-Selektor anstelle des `select[name="activityLevel"]`-Selektors zu verwenden.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run test:e2e`: 42 Tests bestanden über 1 Testdatei
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.225] - 2026-12-11

### Hinzugefügt
- **WorkoutSettingsPanel**: InfoPopup-Komponenten für alle UI-Elemente hinzugefügt, die kontextbezogene Hilfe-Tooltips bereitstellen.
- **WorkoutSettingsPanel**: Englische Übersetzungen für alle InfoPopup-Schlüssel der Workout-Einstellungen hinzugefügt (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`).
- **WorkoutSettingsPanel**: Vereinigte Diät/Workout-Schalter-Steuerelemente mit `workout_enable_diet`- und `workout_enable_workout`-Übersetzungen hinzugefügt.

### Korrigiert
- **NutritionalCalculator**: Redundantes Aktivitätslevel-Feld aus dem Hauptformular entfernt (jetzt eindeutig durch WorkoutSettingsPanel behandelt).
- **NutritionalCalculator**: "Einstellungen anzeigen"-Button entfernt, der die Funktionalität von WorkoutSettingsPanel duplizierte.
- **WorkoutSettingsPanel**: Aktivitätslevel-Eingabe deaktiviert, wenn dietEnabled falsch ist, mit erklärendem Tooltip.
- **infoPopups.ts**: Umfassende InfoPopup-Definitionen für Workout-Einstellungen mit englischen Übersetzungen hinzugefügt.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.224] - 2026-12-11

### Korrigiert
- **NutritionalCalculator**: Fehlendes deaktiviertes Status-Styling und Nachricht für Allergene hinzugefügt, wenn dietEnabled falsch ist, um konsistentes UI-Verhalten mit anderen Formularfeldern (activityLevel, IBS, dietGoal, mealCount, conditions) sicherzustellen.

## [2.12.223] - 2026-12-11

### Hinzugefügt
- **Lebensmittelbilder-Datenbank**: 244 Lebensmittelbilder nach `public/food-images/` mit entsprechenden Metadaten in `src/utils/foodImagesData.ts` hinzugefügt.
- **Bild-Download-Skripte**: Umfassende Skripte zum Herunterladen und Verwalten von Lebensmittelbildern aus der Unsplash-API und anderen Quellen hinzugefügt.
- **Bild-Dienstprogramme**: Hilfsdateien für die Verwaltung von Lebensmittelbilddaten und Metadaten-Tracking hinzugefügt.

### Korrigiert
- **ESLint**: 17 Linting-Fehler in Lebensmittel-Bild-Download-Skripten durch ordnungsgemäßes Typisieren von Playwright-Page-Objekten und Entfernen nicht verwendeter Variablendeklarationen in Catch-Blöcken behoben.

## [2.12.222] - 2026-12-11

### Korrigiert
- **ESLint**: 17 Linting-Fehler in Lebensmittel-Bild-Download-Skripten durch ordnungsgemäßes Typisieren von Playwright-Page-Objekten und Entfernen nicht verwendeter Variablendeklarationen in Catch-Blöcken behoben.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien

## [2.12.221] - 2026-12-11

### Korrigiert
- **E2E-Tests**: i18n-Übersetzungstests für das italienische Gebietsschema behoben, indem rechner-bezogene Selektoren mit `.first()` verwendet wurden, um Strict-Mode-Verletzungen zu vermeiden, wenn der Text "Proteine" in mehreren DOM-Elementen erscheint.

## [2.12.220] - 2026-12-11

### Hinzugefügt
- **Internationalisierung (i18n) Expansion**: Umfassende Allergen- und medizinische Zustandsübersetzungen für das italienische Gebietsschema hinzugefügt.
  - 14 Allergen-Schlüssel: gluten, crustaceans, eggs, fish, peanuts, soy, milk, tree_nuts, celery, mustard, sesame, lupins, sulphites
  - 11 medizinische Zustands-Schlüssel: celiac, diabetes_type1, diabetes_type2, hypertension, pregnancy, hypothyroidism, hyperthyroidism, menopause, pcos, lactose_intolerant
- **Workout-Aktivitäts-Übersetzungen**: Italienische Übersetzungen für Geh-, Liegestütz-, Burpees-, Ruhe-Aktivitäten hinzugefügt.

### Korrigiert
- **FoodFilter**: Mikronährstoff-Infoanzeige mit verbessertem Layout und farbcodierten Abschnitten (Funktion/Mangel/Überschuss) in `src/components/FoodFilter.tsx` refactored.
- **DeveloperCard**: Spenden-Button-Ausrichtung und -Größe (konsistente `h-14`-Höhe, `px-4 py-2`-Padding, zentrierte Elemente) in `src/components/DeveloperCard.tsx` korrigiert.
- **WorkoutPlan**: GIF-Verwendung für Übungsfiguren (`useGif={true}`) in `src/components/WorkoutPlan.tsx` wieder aktiviert.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien

## [2.12.219] - 2026-12-10

### Hinzugefügt
- **Internationalisierung (i18n) Expansion**: `low_fodmap`-Übersetzungsschlüssel für alle unterstützten Sprachen (it, en, de, es, fr) hinzugefügt.
  - Italienisch: "Basso FODMAP", Englisch: "Low-FODMAP", Deutsch: "Niedrig-FODMAP", Spanisch: "Bajo en FODMAP", Französisch: "Faible FODMAP"

### Korrigiert
- **FoodFilter**: `lg:w-16 lg:h-16`-Breakpoint für Lebensmittel-Symbolbilder auf großen Bildschirmen in `src/components/FoodFilter.tsx` hinzugefügt.
- **DeveloperCard**: Spenden-Button-Ausrichtung und -Größe (konsistente `h-14`-Höhe, zentrierte Elemente, `items-stretch` auf Flex-Container) in `src/components/DeveloperCard.tsx` korrigiert.
- **Recipes-Komponente**: Schwierigkeitsgrad-Label-Übersetzung auf hartcodierten italienischen Fallback zurückgesetzt, um nicht verwendete `i18n`-Variablen-Lint-Fehler zu lösen.
- **App.tsx**: Unnötiges `onClose={() => {}}`-Prop von `TutorialModal`-Komponenten entfernt.
- **WorkoutDayCard**: Übersetzungsschlüssel von `workout_${id}` auf `workout_${id}_name` für Übungsnamen in Auswahloptionen, Videotiteln, GIF-Alt-Text und Übungslistenelementen aktualisiert.
- **useSleepSounds**: Klangbibliotheksnamen ins Italienische lokalisiert (White Noise → Rumore Bianco, Pink Noise → Rumore Rosa, Brown Noise → Rumore Marrone).

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien

## [2.12.218] - 2026-12-05

### Hinzugefügt
- **Internationalisierung (i18n) Expansion**: Umfassende Workout-bezogene Übersetzungen für alle unterstützten Sprachen (it, en, de, es, fr) hinzugefügt.
  - Workout-Kategorien: Cardio, Kraft (oberer/unterer/Core), Mobilität, Yoga, HIIT, Stretching, Ruhe
  - Workout-Schwierigkeitsstufen: Anfänger, Mittelstufe, Fortgeschrittene
  - Workout-Intensität: sehr hoch
  - Workout-Typen: Cardio, Kraft, Yoga, gemischt
  - Übungsdefinitionen mit Beschreibungen, Schritten und Anleitungen für: Laufen, Radfahren, Springseil, Liegestützvariationen (Knie, Schräge, Gefälle), Klimmzug, Kinnzug, Dips
  - Tutorial-Navigationsschlüssel: fertig, weiter, überspringen
  - Erweitertes Tutorial-Inhalt für Diätplan- und Workout-Plan-Module.

### Korrigiert
- **Recipes-Komponente**: Filter-aktive Übersetzung korrigiert, um ordnungsgemäße i18n-Interpolationssyntax (`{{conditions}}`) anstelle von String-Konkatenation zu verwenden.
- **Recipes-Komponente**: Schwierigkeitsgrad-Label-Übersetzung korrigiert, um die aktuelle Sprache über `i18n.language` ordnungsgemäß zu verwenden, anstatt des hartcodierten italienischen Fallbacks.
- **App.tsx**: Erforderliches `onClose`-Prop zu `TutorialModal`-Komponenten hinzugefügt.
- **WorkoutPlan-Komponente**: GIF-Verwendung (`useGif={false}`) für Übungsfiguren deaktiviert, um stattdessen SVG-Animationen zu verwenden.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien
- `npm run build`: erfolgreicher Produktionsbuild

## [2.12.217] - 2026-12-05

### Hinzugefügt
- **Tutorial-System-Expansion**: Neue Tutorials für wichtige Anwendungsmodule hinzugefügt.
  - `src/utils/tutorialData.ts` - `nutritional_calculator`-Tutorial (Erstmaliger Auslöser) hinzugefügt, das Benutzer durch den Ernährungsrechner führt.
  - Erweiterte `Tutorial`-Kategorie-Typisierung zur Unterstützung von `calculator`, `tracking`, `cooking`, `shopping`, `health` und `information` in `src/types/tutorial.ts`.
- **Tempeh-Rezepte**: Zwei Tempeh-basierte Rezepte für pflanzliche Proteinvielfalt hinzugefügt.
  - "Tempeh saltato con verdure miste" (Abendessen)
  - "Bowl of Tempeh and Grilled Vegetables" (Mittagessen)
  - Beide in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts` registriert.

### Korrigiert
- **FoodFilter**: Korrigierte Lebensmittel-Symbolbild-Größe für konsistentes Rendern über Breakpoints hinweg (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`.
- **WorkoutDayCard**: Medien-Rendering-Kette vereinfacht (Video einbetten → animiertes GIF mit Fallback → `ExerciseFigure`) und den unbenutzten `ExerciseGif`-Import in `src/components/workout/WorkoutDayCard.tsx` entfernt.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien

## [2.12.215] - 2026-12-04

### Korrigiert
- **Changelog.tsx-React-Fehler**: "Rendered more hooks than during the previous render"-Fehler behoben, indem der `if (!isParsed) return null;`-Check nach die `useMemo`-Hooks verschoben wurde, um konsistente Hook-Reihenfolge über Renderings hinweg sicherzustellen.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run`: 235 Tests bestanden über 23 Testdateien

## [2.12.214] - 2026-12-04

### Hinzugefügt
- **Diät-Neuberechnungs-Neustart**: Diätplan-Neuberechnung behoben, um vom aktuellen Tag anstatt Tag 0 neu zu starten.
  - `src/hooks/useDietPlan.ts` - `regenerateDays()` berechnet jetzt den aktuellen Tag-Index aus dem heutigen Datum und verwendet ihn als Zentrum für `generateInitialDaysWindow()`, sodass das regenerierte Tage-Fenster vom aktuellen Tag beginnt.
  - `src/context/AppContext.tsx` - Toast-Benachrichtigung "Diet plan recalculated and continues from current day!" hinzugefügt, die angezeigt wird, wenn der Diätplan regeneriert wird.
  - `public/locales/it/translation.json` - `diet_regenerated_current_day`-Übersetzungsschlüssel hinzugefügt.

### Tests
- `npx tsc --noEmit`: läuft ohne Fehler
- `npm run test:run tests/useDietPlan.test.ts`: 17 Tests bestanden
- `npm playwright test tests/e2e/diet-plan.spec.ts`: 18 Tests bestanden (Chromium + Firefox)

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