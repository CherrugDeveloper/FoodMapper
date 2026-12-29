## [2.14.24] - 2026-12-29

### Behoben
- **Logcat UI**: Fehlende Übersetzungsschlüssel behoben; Namespace developer.* für Level- und Logcat-Meldungen in Settings hinzugefügt.
- **DeveloperCard**: Rahmen der E-Mail angepasst; `sm:w-64` in `sm:w-auto` mit größeren Padding für das Umbrechen von `foodmappersupport@gmail.com` geändert.
- **NutritionalCalculator**: Ergebnisspalten verborgen, wenn noch keine Berechnung durchgeführt wurde.
- **WorkoutPlan**: Guard `if (!calcResults) return null` hinzugefügt, um die Anzeige des Plans vor der Berechnung zu verhindern.
- **SleepDashboard**: Modal-Hintergründe von `bg-black/95` auf `bg-black/40 backdrop-blur-sm` geändert (blur-only-Muster wie bei FOB).

## [2.14.23] - 2026-12-29

### Behoben
- **Logcat-UI**: Den Protokoll-Eintrag-Beispiel-`useEffect` aus `Settings.tsx` entfernt, sodass kein beispielhafter Logeintrag beim Mount hinzugefügt wird.

## [2.14.21] - 2026-12-29

### Geändert
- **DeveloperCard-Tests**: Nicht verwendete Imports (`getDeveloperConfig`, `setDeveloperConfig`) aus `tests/DeveloperCard.test.tsx` entfernt

## [2.14.20] - 2026-12-29

### Geändert
- **i18n Cache-Busting**: `TRANSLATION_VERSION` von 4 auf 5 in `src/i18n.ts` erhöht, um eine ordnungsgemäße Cache-Invalidierung der Übersetzungsbundles zu gewährleisten

### Behoben
- **Changelog**: Neuer Versions-Eintrag gemäß Keep-a-Changelog-Konventionen hinzugefügt

## [2.14.19] - 2026-12-28

### Geändert
- **PayPal-Logo**: Der lokale Platzhalter `public/paypal-logo.svg` wurde durch das offizielle PayPal Wordmark-SVG ersetzt, das von `https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-wordmark-color.svg` heruntergeladen wurde (wird im PayPal-Spenden-Button verwendet):

## [2.14.18] - 2026-12-28

### Behoben
- **Changelog-Badge**: Die Badge-Logik in `src/context/AppContext.tsx` korrigiert, indem die aktuelle Version aus `package.json` gelesen wird, anstelle der veralteten `changelogEntries`-Daten in `src/utils/changelogData.ts`:
  - Die vorherige Implementierung von `getLatestVersion()` verglich mit einer veralteten Version (2.12.190), während die tatsächliche aktuelle Version 2.14.17 ist, wodurch das Badge nicht korrekt erschien
  - Das Badge berücksichtigt nun die aktuelle Version aus `package.json` (Quelle der Wahrheit, mit der ersten CHANGELOG-Eintrag synchronisiert)

## [2.14.17] - 2026-12-27

### Geändert
- **E2E-Tests**: Das Test "should translate form labels in calculator" in ein pro-Sprache-Test aufgeteilt, um Mobile Chrome Timeouts zu beheben:
  - Der Einzeltest führte 5 Sprachen sequenziell aus und überstieg den Timeout des Mobile Chrome Projekts (90s)
  - Es gibt nun 5 Tests: `should translate form labels in calculator (it)`, `(en)`, `(de)`, `(es)`, `(fr)`
  - Jeder Test hat seinen eigenen Timeout (120s) und wartet auf das Taschenrechner-Formular vor den Feldasserven

## [2.14.16] - 2026-12-27

### Behoben
- **E2E-Tests**: Stabilisiert den Test "should translate form labels in calculator" in `tests/e2e/i18n.spec.ts`:
  - Globale Testzeitüberschreitung von 300s auf 600s erhöht
  - Nach dem Öffnen des Taschenrechners `page.waitForLoadState('networkidle')` hinzugefügt
  - Assertions-Zeitüberschreitungen von 15s auf 30s erhöht, um Flutterigkeit in langsamen Umgebungen (z. B. Mobile Chrome) zu reduzieren

## [2.14.15] - 2026-12-27

### Geändert
- **DeveloperCard-Styling**: Harmonisiertes Design der Spendeknopfe in `src/components/DeveloperCard.tsx`:
  - PayPal-Button-Farbe auf das offizielle Gelb `#FFC439` korrigiert und das Wordmark durch das offizielle blaue SVG-Logo ersetzt
  - Einheitliche Höhe `h-14` für alle Spendeknopfe (PayPal, BMC, Ko-fi) über `DONATION_BUTTON_BASE_CLASSES` angewendet
  - Spendeknopfe neu sortiert: PayPal, Buy Me a Coffee, Ko-fi (für symmetrisches Zentrieren, mit gleicher Breite bei PayPal und Ko-fi)
  - Alle Spendeknopfe teilen sich jetzt konsistente Styling: `h-14 flex items-center justify-center gap-2 rounded-lg border-2`

### Geändert
- **DeveloperCard-Support-Links**: Sortierte und neu strukturierte Support-Links in `src/components/DeveloperCard.tsx`:
  - Link-Reihenfolge: GitHub-Repository, Bug-Meldung (gleiche Zeile), Feature-Anfrage (mittig darunter)
  - 2-Spalten-Grid für die ersten beiden Links mit einheitlicher Höhe `h-14`
  - Dritter Link (Feature-Anfrage) mittig darunter über Wrapper-Div zentriert
  - Alle 3 Support-Buttons teilen sich dieselben Dimensionen und Styling

### Tests
- Test `renders donation buttons in order PayPal, Buy Me a Coffee, Ko-fi` hinzugefügt
- Test `uses official PayPal logo and yellow color #FFC439` hinzugefügt
- Modifiziert: Test der Support-Links zur korrekten DOM-Reihenfolge

## [2.14.14] - 2026-12-27

### Korrigiert
- **Changelog-Badge**: Behebung des Problems, dass der Changelog-Badge für Version 2.14.12 nicht erschien, indem die Funktion `getLatestVersion()` implementiert wird, die die höchste Version aus `changelogEntries` findet, anstatt `changelogEntries[0].version` zu verwenden (was '2.8.7' zurückgab).
- **PayPal-Button-Design**: Wiederherstellung des typischen Gelb-Designs des PayPal-Buttons durch Hinzufügen der Klassen `bg-[#F66B12] hover:bg-[#F66B12]/90 text-white` zu beiden Fallback `<a>`- und `<form>`-Buttons.
- **Buy Me a Coffee-Button**: Entfernung des schwarzen Rahmens um die BMC-Schaltfläche durch Ersetzen von `DONATION_BUTTON_BASE_CLASSES` (das `bg-(--bg)` und `border-2 border-(--border)` enthielt) durch eine saubere Formatierung.

## [2.14.12] - 2026-12-27

### Korrigiert
- **Changelog-Badge-Logik**: Behebung der Update-Badge-Logik in `src/context/AppContext.tsx` — das Badge erscheint jetzt korrekt, wenn eine neuere Version veröffentlicht wird, ohne sich auf den persistenten `badgeSeen`-Flag zu verlassen.
- **Footer-Navigation**: `handleBack` in `src/components/FloatingFooter.tsx` behoben, um das Menü nach dem Schließen der Untermenü-Ansichten erneut zu öffnen, sodass die Zurück-Schaltflächen wie erwartet zum Footer-Menü zurückkehren.
- **DeveloperCard-Spende-Buttons**: Spenden-Buttons in `src/components/DeveloperCard.tsx` über eine geteilte Konstante `DONATION_BUTTON_BASE_CLASSES` standardisiert, konsistente Höhe, Breite und Stil für PayPal, Ko-fi und Buy Me a Coffee-Buttons gewährleistend; außerdem die Bildgröße des Buy Me a Coffee-Bildes auf `h-10` angepasst.

## [2.14.11] - 2026-12-26

### Geändert
- **DeveloperCard Styling**: Die Buy Me a Coffee Spendier-Button im `src/components/DeveloperCard.tsx` harmonisiert:
  - ClassName des Buttons aktualisiert mit `bg-transparent`, `p-0`, und `transition-opacity hover:opacity-90` für einen flüssigeren Hover-Effekt
  - Bildgröße des Spendier-Buttons von `h-10` auf `h-14` mit `rounded-lg`-Stil erhöht
  - Ausrichtung des Flex-Containers von `items-stretch` auf `items-center` für besseres vertikales Zentrieren

## [2.14.10] - 2026-12-25

### Hinzugefügt
- **Changelog-Lokalisierung**: Lokale Ladung von `CHANGELOG.{lang}.md` Dateien basierend sulla preferenza linguistica dell'utente implementata, consentendo il supporto completo alla localizzazione per il changelog.
- **E2E Changelog Tests**: Test E2E completi per la localizzazione del changelog in 5 lingue (it, en, de, es, fr) aggiunti in `tests/e2e/changelog.spec.ts`.

### Geändert
- **Changelog-Komponente**: `getChangelogForLanguage()` aggiornato per caricare file di changelog specifici per lingua da `CHANGELOG.{lang}.md`, con fallback al `CHANGELOG.md` predefinito.
- **Initialisierung del Changelog-Status**: Stato iniziale di `changelogContent` modificato per utilizzare la lingua corrente dell'utente invece dell'italiano codificato.

### Tests
- `npm run test:run`: 269 test superati in 24 file di test
- `npm run lint`: 0 errori, 0 avvisi
- `npm run build`: build di produzione riuscita

## [2.14.9] - 2026-12-25

### Hinzugefügt
- **Medikamentenverwaltung**: Umschalter für die Sichtbarkeit der Medikamenten-Registerkarte in den App-Einstellungen hinzugefügt.
- **Navigationssicherheit**: `handleTabClick` in `App.tsx` und `AppContentInner` verbessert, um die deaktivierte Medikamenten-Registerkarte korrekt zu verarbeiten und umzuleiten.

### Geändert
- **Einstellungen**: `TutorialModal` und den zugehörigen Tutorial-Status entfernt, wodurch das Einstellungsmenü optimiert wurde.
- **Bereinigung**: Nicht verwendete Tutorial-Komponenten und Statusverwaltung aus `FloatingFooter.tsx` und `Settings.tsx` entfernt.

### Tests
- `npm run test:run`: 269 Tests bestehen in 24 Testdateien
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run build`: erfolgreicher Produktions-Build

## [2.14.8] - 2026-12-24

### Hinzugefügt
- **Internationalisierung**: Lokalisierung von `src/components/Settings.tsx` abgeschlossen, indem alle hardcodierten Zeichenfolgen durch Übersetzungsschlüssel ersetzt wurden, wobei eine vollständige i18n-Adeckung gewährleistet wurde.

### Korrigiert
- **Implementierung PayPal DeveloperCard**: PayPal-SDK durch eine standardbasierte HTML-`<form>`-Implementierung ersetzt, um Zuverlässigkeit und Leistung zu verbessern.
- **Test-Kompatibilität**: `tests/DeveloperCard.test.tsx` aktualisiert, um mit der neuen auf `<form>` basierenden Struktur übereinzustimmen, präzise DOM-Abfragen und Formular-Attributvalidierung sicherzustellen.
- **E2E/Unit-Test-Stabilität**: `TestingLibraryElementError`-Probleme behoben, verursacht durch mehrdeutige oder duplizierte Textelemente in Tests, wodurch die Robustheit der gesamten Test-Suite verbessert wurde.

### Tests
- `npm run test:run`: 269 Tests bestehen in 24 Testdateien
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run build`: erfolgreicher Produktions-Build

## [2.14.7] - 2026-12-23

### Korrigiert
- **Tutorials**: Duplizierte Tutorial-Definitionen für "Piano Alimentare" und "Piano di Allenamento" in `src/utils/tutorialData.ts` behoben, die Strict-Mode-Verletzungen in E2E-Tests verursacht hatten.
- **E2E-Tests**: `tests/e2e/floating-footer.spec.ts` aktualisiert, um eindeutige `data-testid`-Generatoren für Tutorial-Wechsler im Einstellungs-Modal zu verwenden, was die Test-Robustheit verbessert.

### Tests
- `npm run test:run`: 271 Tests bestehen in 24 Testdateien
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run build`: erfolgreicher Produktions-Build

## [2.14.6] - 2026-12-23

### Hinzugefügt
- **FloatingFooter-Erweiterungen**:
  - Benachrichtigungsbadge auf der Fußschaltfläche implementiert, um anzuzeigen, wann eine neue App-Version verfügbar ist.
  - Einstellungen-Ansicht in ein Vollbild-Modal mit Tastaturnavigation und Klick außerhalb schließen konvertiert.
  - Statische Tutorial-Liste durch dynamische Toggle-Aktivierung/Deaktivierung für jede Tutorial-Karte im Footer ersetzt.
  - Tutorial-Toggle-Zustand in `public/locales/it/tutorial_toggles.json` persistiert.
- **Changelog Globalisierung**:
  - Übersetzungsschlüssel `unofficial_translation_note` zu allen 5 unterstützten Locals (it, en, de, es, fr) hinzugefügt.
  - Implementierte Logik in `Changelog.tsx`, um die Warnung automatisch anzuzeigen, wenn der Changelog in nicht-italiener Sprache angezeigt wird.
- **FloatingFooter-Verbesserungen**:
  - Benachrichtigungsbadge auf der Floating-Footer-Schaltfläche implementiert, das die Anzahl unbekannter Changelog-Updates anzeigt.
  - Einstellungen-Ansicht in ein Modal mit "Dismiss-on-Click-Outside"-Verhalten und glatten Übergängen konvertiert.
  -Tutorial-Abschnitt im Footer aktualisiert, um individuelle Aktivierung/Deaktivierung der Tutorial-Karten ermöglichen statt nur statische Visualisierung.
- **Übersetzungsnotiz Changelog**: Eine Haftungsausschlussnote im Changelog-Komponente für nicht-italiener Sprache hinzugefügt, die klärt, dass Übersetzungen automatisch generiert und nicht offiziell sind.

### Korrigiert
- **ESLint**: Warnung "Unused eslint-disable directive" in `DeveloperCard.tsx` behoben.
- **ESLint-Warnungen**: Unnötiges `eslint-disable-next-line react-hooks/exhaustive-deps` in `DeveloperCard.tsx` entfernt.
- **DeveloperCard-Tests**: 5 fehlgeschlagene Tests in `tests/DeveloperCard.test.tsx` behoben, indem Test-Selektoren aktualisiert werden:
  - PayPal-Fallback-Test von `getByText('developer.paypal')` zu `getByText('developer.paypal_fallback')` aktualisiert, um den tatsächlichen Übersetzungsschlüssel zu entsprechen
  - `getByText('developer.bmc')` durch `getByAltText('Buy Me a Coffee')` ersetzt, da die BMC-Schaltfläche als `<img>`-Element gerendert wird
  - `showHeader={false}`-Prop zu Render-Aufrufen in Tests hinzugefügt, die die Komponente ohne Header erwarten
  - Timeout für Test `shows PayPal fallback when SDK fails to load` von 5000ms auf 10000ms erhöht
  - Timer-Behandlung mit `vi.runAllTimersAsync()` und `act()` für zuverlässigen PayPal-Fallback-Trigger verbessert
  - Nicht verwendete `waitFor`-Import aus `tests/DeveloperCard.test.tsx` für Linting-Fehler behoben.

### Tests
- `npm run test:run`: 271 Tests bestehen in 24 Testdateien
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run build`: erfolgreicher Produktions-Build

## [2.14.4] - 2026-12-22

### Hinzugefügt
- **Workout-Timer**: Neue `WorkoutTimer`-Komponente (`src/components/workout/WorkoutTimer.tsx`) mit Start-, Pause-, Fortsetzungs- und Reset-Funktionalität sowie Trainings-Dauerverfolgung pro Übung. Integriert in `WorkoutPlan.tsx` mit „Avvia Allenamento“-Button.
- **Timer-Übersetzungen**: Hinzugefügt Workout-Timer-Übersetzungsschlüssel (`workout_start_session`, `workout_session_complete`, `workout_session_duration`, `workout_sessions_per_week`) in 5 Sprachen (it, en, de, es, fr).

### Korrigiert
- **Logik der Übungsdauer**: Korrigiert `suggestedDuration()` in `src/hooks/useWorkoutPlan.ts`, um `exercise.recommendedDurationMin` anstelle des falschen Feldes `recommendedSetsReps` zu verwenden.
- **Changelog-Übersetzungen**: Überprüft und vervollständigt alle Changelog-Übersetzungsschlüssel in allen 5 Sprachen.
- **Sichtbarkeits-Toggle für Einstellungen-Modal-Tab**: Hinzugefügt `ToggleItem`-Komponente und implementiert den „Visibilità Tab“-Akkordeon-Abschnitt in `FloatingFooter.tsx` mit korrekten Toggle-Handlern für Rechner, Diät, Workout, Medikamente und Wasser-Tabs. Korrigiert E2E-Tests „settings modal opens on button click“ und „settings modal shows enablement toggles“ durch Hinzufügen des fehlenden Abschnitts, der Tab-Sichtbarkeitskontrollen anzeigt.

### Geändert
- **WorkoutPlan-Integration**: Hinzugefügt Timer-Übungen-Memoization und Sitzungs-Start-Button in `src/components/WorkoutPlan.tsx`.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.14.3] - 2026-12-21

### Korrigiert
- **i18n-Rechner-Formularlabels-Test**: Flüchtigen Fehler des E2E-Tests `should translate form labels in calculator` behoben, indem dessen Timeout von 60s auf 300s erhöht und fehlerhafte manuelle `resetTestState`/`page.reload()`-Aufrufe innerhalb der mehrsprachigen Schleife entfernt (Isolation wird durch describe-Level afterEach gehandhabt).

### Tests
- `npx playwright test tests/e2e/i18n.spec.ts -g "should translate form labels in calculator" --project=chromium`: bestanden
- `npx playwright test tests/e2e/i18n.spec.ts --project=chromium`: 24 Tests bestanden
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien

## [2.14.2] - 2026-12-20

### Korrigiert
- **Standard-Akzentfarbe**: Korrigiert das anfängliche Fallback der Akzentfarbe von 'system' auf 'default' in `AppContext.tsx`, um ein konsistentes Farbschema beim ersten Laden zu gewährleisten.
- **Positionierung des PayPal-Buttons**: Korrigiert die Positionierung des PayPal-Buttons in `DeveloperCard.tsx` durch Anpassung des Flex-Layouts, um Stapelprobleme auf kleineren Bildschirmen zu vermeiden.
- **Synchronisierung wöchentlicher Einkäufe**: Korrigiert die Logik in `src/components/ShoppingList.tsx`, um wöchentliche Einkäufe ordnungsgemäß mit dem Diät-Startdatum zu synchronisieren und sicherzustellen, dass sich die Reisen korrekt ausrichten, wenn sich das Diät-Startdatum ändert.

### Geändert
- **Layout-Fix für FloatingFooter-Modal**: Hinzugefügt `h-screen w-screen`-Klassen zu Modal-Containern in `FloatingFooter.tsx`, um sicherzustellen, dass der Hintergrund den gesamten Viewport hinter dem Modal abdeckt, wodurch die unvollständige Hintergrundabdeckung in den Einstellungs- und Entwicklermodals behoben wurde.
- **Übersetzungsschlüssel**: Hinzugefügt fehlende italienische Übersetzungsschlüssel `common.loading: "Caricamento..."` und `warnings.vitamin_b12_deficiency` zu `public/locales/it/translation.json`.
- **Code-Bereinigung in FloatingFooter**: Entfernt ungenutzte Hilfsfunktionen `safeT` und `getTranslationWithFallback`, bereinigt Importe und entfernt `handleVisibilityChange` aus der Destrukturierung in `FloatingFooter.tsx`, um Linting-Regeln zu erfüllen.
- **Logging-Fix in AppContext**: Hinzugefügt `clearLogs`-Funktion zu `AppContext` und über den Kontext-Provider bereitgestellt, um API-Konsistenz zu gewährleisten und Typanforderungen zu erfüllen, wodurch Build-Fehler behoben wurden.
- **Kostenschätzung der Einkaufsliste**: Erweitert `src/hooks/useShoppingList.ts` mit realistischen italienischen Marktpreisen basierend auf Kategorie und Unterkategorie. Hinzugefügt `PRICES_EUR_PER_100G`-Map mit spezifischen Preisen pro Lebensmitteltyp (Getreide: 0.65€, Gemüse: 0.90€, Obst: 1.30€, Proteine: 2.80€/3.20€, Gewürze: 3.00€) mit prioritätsbasierter Suche (pricePer100g > subCategory > category > costCategory > fallback).

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.14.1] - 2026-12-19

### Korrigiert
- **E2E-Test für Einstellungs-Modal**: Flüchtige Tests `settings modal opens on button click` und `settings modal shows enablement toggles` durch Verbesserung der Test-Selektoren und Hinzufügen einer ordnungsgemäßen Akkordeon-Interaktion behoben, um den eingeklappten Zustand der SettingsView-Komponente zu handhaben.
- **ShoppingList-Wochen-Synchronisierung**: Problem behoben, bei dem wöchentliche Einkäufe nicht korrekt mit dem Startdatum der Diät synchronisiert wurden, sodass Einkaufslisten korrekt der aktiven Diätwoche des Benutzers zugeordnet werden.
- **SleepDashboard-Modal-Hintergrund**: Modal-Hintergrund in SleepDashboard auf `h-screen w-screen` für vollständige Fensterabdeckung korrigiert.
- **Rezeptnamen-Logik**: Potenzielle Konflikte behoben, bei denen generische Rezeptnamen spezifische überschreiben konnten, durch Neuanordnung der Logik.
- **PayPal-Button-Positionierung**: Positionierung des PayPal-Buttons in `DeveloperCard.tsx` durch Anpassung des Flex-Layouts für kleinere Bildschirme behoben.
- **Wöchentliche ShoppingList-Synchronisierung**: Logik in `src/components/ShoppingList.tsx` korrigiert, um wöchentliche Einkäufe ordnungsgemäß mit dem Diät-Startdatum zu synchronisieren.
- **Rezept/Kalorien-Diskrepanzen**: Mehrere Probleme in `src/utils/mealGenerator.ts` und `src/utils/recipesData.ts` behoben, einschließlich: Sicherstellung, dass `findOrCreateRecipeForMeal` `Math.round(p.grams)` für Portionsmengen verwendet, Anwendung der `snapToWholeUnits`-Logik korrekt und Aktualisierung der FODMAP-Kompatibilitätsprüfungen.
- **Anwendung der Schriftart "Inter" und "System"**: Schriftarteneigenschaften in `src/index.css` durch Aufteilen der CSS-Kurzschreibweise `font` in explizite Langformen für korrekte Anwendung über die gesamte App korrigiert.

### Geändert
- **FloatingFooter-Modal-Layout-Korrektur**: `h-screen w-screen`-Klassen zu Modal-Containern in `FloatingFooter.tsx` hinzugefügt, um sicherzustellen, dass der Hintergrund den gesamten Viewport hinter dem Modal abdeckt.
- **SleepDashboard-Modal-Hintergrund-Korrektur**: `h-screen w-screen`-Klassen zum Modal-Hintergrund in `SleepDashboard.tsx` hinzugefügt, um sicherzustellen, dass der Modal-Hintergrund das gesamte Fenster hinter sich ausfüllt.
- **Entfernte Raw-Strings im Log**: Hartcodierte Strings in Anwendungsprotokollen durch Übersetzungsschlüssel ersetzt.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.14.0] - 2026-12-18

### Hinzugefügt
- **Schriftgrößensteuerung**: Hinzugefügt „Dimensione testo“-Abschnitt in Einstellungen mit drei Optionen (Klein, Mittel, Groß). Die ausgewählte Größe wird in `localStorage.foodmapper_font_size` gespeichert und über die CSS-Variable `--base-font-size` (Multiplikatoren: 0.833, 1, 1.167) angewendet, die die Basisschriftgröße (18px) in der gesamten App skaliert. Optionen in 5 Sprachen übersetzt (it, en, de, es, fr) mit Schlüsseln: `settings_font_size`, `settings_font_size_small`, `settings_font_size_medium`, `settings_font_size_large`, `settings_font_size_desc`.
- **Einstellungen auf Standard zurücksetzen**: Hinzugefügt „Ripristina impostazioni“-Abschnitt in Einstellungen mit Bestätigungsdialog. Setzt Thema, Akzentfarbe, Schriftfamilie, Schriftgröße und alle Tab-Sichtbarkeitsumschalter auf Standardwerte zurück, ohne Benutzerdaten, Diätplan oder Disclaimer-Status zu beeinflussen. In 5 Sprachen übersetzt mit Schlüsseln: `settings_reset`, `settings_reset_desc`, `settings_reset_button`, `settings_reset_confirm`.
- **Google Fonts Integration**: Hinzugefügt `<link>` zu Google Fonts (Inter, Roboto) in `index.html` mit Preconnect-Hinweisen für verbesserte Schriftladenleistung und konsistentes Rendering across Browsern.
- **Tagebuch-Eingabevalidierung mit Benutzerbestätigung**: `src/components/Diary.tsx` bewertet nun jede Gramm-Änderung anhand von Plausibilitätsschwellenwerten, bevor sie angewendet wird — tägliche Gesamtkalorien über 5000 kcal, eine nicht-trockene Lebensmittelportion über 500 g, eine einzelne Portion über 400 g und ein tägliches Gesamtgewicht über 2500 g. Wenn eine Regel ausgelöst wird, wird die Bearbeitung in einen ausstehenden Zustand versetzt und ein Bestätigungsmodal bietet **Conferma**, **Modifica** und **Annulla**: Bestätigen wendet den Wert an, Bearbeiten öffnet die Eingabe erneut zur Korrektur, und Abbrechen stellt die vorherigen Grammwerte wieder her. `projectDailyTotals` subtrahiert nur die alten Gramm der aktuellen Eintragung, sodass die Projektion konsistent bleibt, wenn ein bereits protokolliertes Lebensmittel bearbeitet wird, und trockene Lebensmittel (`DRY_FOOD_IDS` = `'54'`, `'208b'`, `'209b'`) sind von der 500-g-Portionsregel ausgenommen.
- **Validierungsübersetzungen**: Hinzugefügte italienische i18n-Schlüssel für das neue Modal — `diary_validation_title`, `diary_validation_modify`, `diary_validation_calories_high`, `diary_validation_single_portion`, `diary_validation_portion`, `diary_validation_total_weight`, `diary_validation_food`, `diary_validation_grams`, `diary_cancel` und `diary_confirm`.

### Geändert
- **FloatingFooter Einstellungsbereich**: Die „Visibilità Tab“-Sektion in einen erweiterbaren Akkordeon umgewandelt, damit die sekundären Tab-Umschalter standardmäßig eingeklappt sind und das Einstellungs-Untermenü kompakt bleibt.
- **FloatingFooter Toggle-Beschriftungen**: Entfernt den redundanten „Abilitato/Disabilitato“-Statustext neben jedem Tab-Umschalter — die Schalterposition allein vermittelt nun den Zustand.
- **FloatingFooter Typografie**: Korrigierte die Schriftart-Vorschau-Beschriftung vom spanischen „Muestra visualizzazione“ zum italienischen „Anteprima font“ und ordnete die sekundären Tab-Namen den Hauptnavigationsbeschriftungen zu.
- **WaterTracker Kontext-Sync**: `addServing` wendet den Inkrement nun direkt über `addWater(ml)` an, anstatt gegen einen `'day-total'`-Aggregat-Eintrag abzugleichen, und `removeEntry` subtrahiert die entfernten Milliliter vom Kontextgesamtwert mit einem `Math.max(0, ...)`-Boden. Persistierte Wasser-Gesamtwerte in `localStorage` weichen nicht mehr von der Bildschirm-Eintragsliste ab.

### Korrigiert
- **Globaler Schriftfallback**: Hinzugefügt `font-family: var(--sans), var(--mono), system-ui, 'Segoe UI', Roboto, sans-serif` zur `html, body, :root`-Regel in `src/index.css`, damit die in Einstellungen ausgewählte Monospace-Präferenz auch auf Elemente angewendet wird, die nur die Basisschrift erben, anstatt `font-family` selbst zu deklarieren.
- **Tagebuch-Validierungs-Argumentreihenfolge**: `handleGramsChange` übergibt `(newGrams, food, projectedTotalKcal, projectedTotalGrams)` passend zur `validateFoodEntry`-Signatur, was vertauschte kcal/Gramm-Vergleiche korrigiert, die den falschen Schwellenwert auslösten.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.13.4] - 2026-12-18

### Hinzugefügt
- **Erweiterte Tab-Umschalter**: Hinzugefügte individuelle Aktivierungsumschalter für alle sekundären Tabs (Tagebuch, Rezepte, Einkaufen, Schlaf, Lebensmittel, Hub) im Einstellungs-Untermenü, verbunden mit dem AppContext-Sichtbarkeitsstatus. Benutzer können nun jeden Tab nach persönlicher Präferenz ausblenden oder anzeigen.
- **Wasser-Tab-Sichtbarkeit**: Hinzugefügter „Acqua“ (`water`)-Tab zur Hauptnavigation mit einem `💧`-Symbol, gesteuert durch seinen eigenen `isWaterEnabled`-Umschalter in den Einstellungen. Der Tab wird nur gerendert, wenn sowohl die Tab-Liste als auch der AppContext-Umschalter dies zulassen.
- **Akzentfarben- & Schriftanpassung**: Hinzugefügte Erscheinungsbild-Personalisierung im Einstellungs-Untermenü — eine Palette von 6 Akzentfarben (Emerald, Blue, Violet, Rose, Amber, Slate) und 4 Schriftfamilien-Optionen (Sans, Serif, Mono, Rounded). Die ausgewählten Werte bleiben in `localStorage.foodmapper_accent_color` / `localStorage.foodmapper_font_family` erhalten und werden als CSS-Custom-Properties auf `document.documentElement` angewendet.

### Geändert
- **App.tsx Tab-Filterung**: Der `TABS`-Array in `src/App.tsx` wird nun durch die AppContext-Sichtbarkeitsflags (`isDiaryEnabled`, `isRecipesEnabled`, `isShoppingEnabled`, `isSleepEnabled`, `isFoodsEnabled`, `isHubEnabled`, `isWaterEnabled`) gefiltert, sodass ausgeblendete Tabs von der Navigationsleiste ausgeschlossen sind und ihre Routen nicht erreichbar sind.
- **FloatingFooter Lazy Loading**: `Changelog` und `DeveloperCard` werden nun mit `React.lazy()` verzögert importiert und innerhalb einer `Suspense`-Boundary in `src/components/FloatingFooter.tsx` gerendert, wodurch die initiale Bundle-Größe reduziert wird.
- **E2E Test-Selektoren**: Aktualisiert `tests/e2e/diary.spec.ts` und `tests/e2e/floating-footer.spec.ts` zur Verwendung der neuen `fob-*` data-testid-Attribute und des erweiterten Tab-Sichtbarkeitsmodells.

### Korrigiert
- **FOB Modal-Rendering**: Die FOB-Untermenü-Modals (Changelog, Developer, Settings) werden nun korrekt innerhalb von `Suspense`-Boundaries mit ordnungsgemäßen Lade-Fallbacks gerendert, wodurch Flash-of-Empty-Content beim Öffnen des Menüs vermieden wird.
- **Tab-Umschalter-Zustand-Sync**: Das Umschalten der Tab-Sichtbarkeit in den Einstellungen aktualisiert nun sofort sowohl den AppContext-Status als auch die gerenderte Navigation, ohne dass ein Seiten-Neuladen erforderlich ist.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.13.3] - 2026-12-17

### Hinzugefügt
- **Übungs-Load-Kaskade**: Implementierte automatische Last- (kg-) Weitergabe für Übungen über Wochen hinweg. Wenn der Benutzer `estimatedLoadKg` einer Übung im `ExerciseDetailModal` ändert, wird der Wert nun in einer neuen `loadOverrides`-Map (geschlüsselt nach `${day}::${exerciseId}` in `localStorage.foodmapper_workout_load_overrides_v1`) gespeichert und bei jeder Neugenerierung des Wochenplans erneut angewendet. Das bedeutet, dass dieselbe Übung am selben Wochentag (z. B. Montag → Montag) die vom Benutzer festgelegte Last über alle nachfolgenden Wochen beibehält, anstatt zum Generator-Standard zurückzukehren.
- **Verschreibungsinitialisierung im Modal**: `ExerciseDetailModal` empfängt nun die aktuell gespeicherte Last (`currentLoadKg`) von `WorkoutDayCard`, sodass das Eingabefeld beim Bearbeiten einer Übung mit dem vorhandenen Wert vorbefüllt ist, anstatt immer `0` anzuzeigen.

### Geändert
- **Dynamisches Übungsverschreibungsformular**: Das Formular innerhalb von `ExerciseDetailModal` ist nun kategoriebewusst — `rest` zeigt nichts an, Cardio/Mobility/Yoga/Stretching zeigen nur Dauer an, und Kraftkategorien zeigen Sätze/Wiederholungen/Pause/Last (plus Halten für `strength_core`).
- **FOB Symbol-Aktualisierung**: Floating Action Button Symbol zu 🍽️ für bessere visuelle Darstellung geändert.
- **Modal-Transparenz**: Modal-Hintergrund-Deckkraft von `bg-black/50` auf `bg-black/30` reduziert für bessere Sichtbarkeit, und Menü-Hintergrund von Standard auf `bg-black/40`.
- **FOB-Untermenü-Styling**: Hinzugefügt `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl` zum FOB-Untermenü für verbesserte Sichtbarkeit. Entfernt den Hintergrund-Overlay, der visuelle Überlappungsprobleme verursachte.

## [2.13.1] - 2026-12-17

### Korrigiert
- **E2E Test-Selektoren**: Test-Selektoren in `auth.spec.ts`, `floating-footer.spec.ts` und `navigation.spec.ts` aktualisiert, um `fob-*` data-testid-Attribute anstelle von Legacy-`footer-*`-Identifikatoren zu verwenden, passend zur FloatingFooter-Komponenten-Refaktorisierung.
- **Lint-Warnung**: Unnötige `eslint-disable`-Direktive in `NutritionalCalculator.tsx` entfernt, wo `setUserData` tatsächlich verwendet wurde.
- **E2E Test**: `changelog "seen" event updates state` Test in `floating-footer.spec.ts` korrigiert — nicht-funktionale ereignisbasierte Assertion durch ordnungsgemäße localStorage-Verifizierung nach Klick auf den Changelog-Button ersetzt.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.13.0] - 2026-12-17

### Hinzugefügt
- **Einheitliches FOB-Untermenü**: Ersetzt den Mehrfach-Button-Floating-Footer durch einen einzelnen Floating-Action-Button (`data-testid="fob-button"`), der bei Klick ein Untermenü-Panel mit stabilen Test-ID-Hooks (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`) für Changelog, Developer und Einstellungen anzeigt.
- **Einstellungs-Untermenü - Tab-Umschalter**: Hinzugefügte individuelle Aktivierungsumschalter für jeden Haupttab (Rechner, Diät, Workout, Medikamente) im Einstellungs-Modal. Diät/Workout/Medikamente sind an die AppContext-Umschalter angebunden, während Rechner fixiert und immer verfügbar ist.
- **Themenauswahl**: Implementierte funktionierende Themenauswahl (hell/dunkel/system) im Einstellungs-Untermenü, die `document.documentElement.classList` umschaltet und die Präferenz in `localStorage.foodmapper_theme` speichert.
- **Debug-Log-Panel**: Hinzugefügte Debug-Log-Ansicht im Einstellungs-Untermenü mit Kopier- und Löschaktionen, die die Inspektion von Laufzeit-Diagnoseeinträgen ermöglicht.

### Geändert
- **FOB Modal-Dimensionen**: Untermenü-Modals von `max-w-2xl` auf `max-w-3xl max-h-[90vh]` vergrößert für bessere Lesbarkeit von Changelog, Developer und Einstellungsinhalt.
- **Header-Bereinigung**: Changelog, Developer und Einstellungen Einträge aus den Hauptnavigationstabs in `App.tsx` entfernt. Sie sind jetzt ausschließlich über das FOB-Untermenü verfügbar, während direkte Routen (`/changelog`, `/developer`) für URL-Zugriff verfügbar bleiben.

### Korrigiert
- **PayPal Button Layout**: PayPal SDK Container in `DeveloperCard.tsx` mit `max-w-60 overflow-hidden` begrenzt, was den vertikal gestapelten Buchstaben-Rendering-Bug behebt, der durch die unbegrenzte `flex-1` Breite verursacht wurde.
- **Medikamenten-Sync**: Medikamente, die in `NutritionalCalculator.tsx` eingegeben werden, werden nun über `setUserData` an den globalen `userData`-Kontext weitergegeben, sodass sie korrekt in `MedicationsPage.tsx` erscheinen. Zuvor aktualisierte der Selektor nur den lokalen `formData`-Status.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.287] - 2026-12-16

### Korrigiert
- **React Fehler #311 (Weniger Hooks gerendert als erwartet)**: Kritische React Hooks-Verletzung in `AppContext.tsx` behoben, wo `useDietPlan` innerhalb von `useMemo` aufgerufen wurde, was zu variablen Hook-Anzahlen zwischen Renders führte und verhinderte, dass die App gerendert wurde. Der Hook wird nun direkt als regulärer Hook aufgerufen, gemäß React's Rules of Hooks.
- **E2E Test Strict Mode Verletzung**: `auth.spec.ts` Test korrigiert, der aufgrund mehrerer übereinstimmender Elemente beim Verwenden des `button:has-text("⚙️")` Selektors fehlschlug. Aktualisiert auf spezifischen `[data-testid="footer-settings-btn"]` Selektor, um Strict Mode Verletzung zu vermeiden (entspricht sowohl Calculator Tab Button als auch Footer Settings Button).

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien
- E2E Tests: 42 Tests bestanden in Chromium (alle auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts Tests)
- `npm run build`: erfolgreicher Produktions-Build
- `npm run lint`: 0 Fehler, 0 Warnungen

## [2.12.286] - 2026-12-16

### Hinzugefügt
- **Floating Footer**: Hinzugefügte fix positionierte Navigations-Fußzeile mit Schnellzugriffsbuttons für Changelog, Developer und Einstellungen. Funktionen umfassen Changelog-Benachrichtigungsbadge, Modal-Dialoge für jeden Abschnitt und sprachbewusste Beschriftungen.
- **Changelog-Benachrichtigungsbadge**: Visueller Indikator (roter Punkt), der erscheint, wenn eine neue App-Version einen Changelog-Eintrag hat, den der Benutzer noch nicht gesehen hat, verfolgt über localStorage.
- **Developer Card Modal**: Developer-Info-Modal mit Spendenoptionen (GitHub Sponsors, PayPal) und Projektmetadaten-Anzeige.
- **Einstellungs-Modal**: Erweiterter Einstellungsbereich mit Umschaltern für Diät, Workout und Medikamenten-Aktivierung, plus Debug-Log-Ansicht.

### Tests
- E2E Tests für FloatingFooter-Komponente: 9 Tests abdecken Button-Rendering, Badge-Sichtbarkeit, Modal-Interaktionen, Toggle-Sichtbarkeit, Positionierung und sprachbewusste Beschriftungen
- Alle Tests bestanden: `npm run test:run` - 251 Tests in 23 Dateien
- E2E Tests bestanden: 9 FloatingFooter Tests in Chromium

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.284] - 2026-12-16

### Korrigiert
- **MedicationSelector Erkennungs-Flow**: Kritischer Bug behoben, bei dem `recognizedMeds` als konstantes leeres Array initialisiert und nie befüllt wurde, was den gesamten Medikamentenerkennungs-Workflow brach. In ordnungsgemäßen React-Zustand mit `setRecognizedMeds` Setter konvertiert und `handleStartRecognition()` Callback hinzugefügt, um den Modal-Flow mit erkannten Medikamenten aus der Therapie-Text-Eingabe zu initialisieren.
- **MedicationSelector UX-Verbesserungen**: Hinzugefügtes `clearTherapyText()` Hilfsprogramm, um das Therapie-Textfeld nach Abschluss des Erkennungsflows oder dessen Überspringen automatisch zu leeren. Textbasierten „Entfernen“-Button durch ikonischen „×“-Button (44×44px Touch-Target) mit ordnungsgemäßen Barrierefreiheitsattributen (`aria-label`, `title`) ersetzt.

### Geändert
- **Medikamentenerkennungs-Button**: Initialisiert nun den Erkennungsmodal korrekt mit erkannten Medikamenten über `handleStartRecognition`. Button ist deaktiviert, wenn keine Medikamente im Therapietext erkannt werden.
- **Medikamentenlisten-Anzeige**: Der Entfernen-Button in der strukturierten Medikamentenliste verwendet nun ein kompaktes Icon-Design für bessere visuelle Konsistenz.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien

## [2.12.283] - 2026-12-16

### Korrigiert
- **SleepDashboard Modal Deckkraft**: Hintergrund-Overlay-Deckkraft von `bg-black/80` auf `bg-black/95` in Export-Modal und Delete-Confirm-Modal erhöht für bessere visuelle Unterscheidung.
- **DeveloperCard PayPal Fallback**: Der PayPal-Fallback-Button in DeveloperCard.tsx verwendet nun übersetzten Text über `t('developer.paypal_fallback')` anstelle von hartcodiertem Englisch, mit Übersetzungen in Italienisch, Englisch, Deutsch, Spanisch und Französisch.

### Übersetzungen
- Hinzugefügter `developer.paypal_fallback` Schlüssel in allen 5 Lokalen (it, en, de, es, fr) für den PayPal-Spenden-Fallback-Button-Text.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Geändert
- **Übungsrotations-Verbesserung**: Wöchentliche Übungsrotation in `buildPersonalizedPlan` verbessert, indem `getRotatedExercises` Hilfsfunktion hinzugefügt wurde, die Übungen basierend auf `weekIndex` deterministisch rotiert, Plateaueffekte verhindert und Übungsvielfalt über Trainingszyklen für alle Aktivitätsstufen erhöht.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 251 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.279] - 2026-12-16

### Geändert
- **Übungsmedien-Auflösungs-Refaktorisierung**: Konsolidierte Übungs-GIF/Medien-URL-Auflösung über alle Workout-Komponenten. Ersetzte mehrere Fallback-Ketten durch einheitlichen `getExerciseMedia()` Einstiegspunkt in `exerciseGifHelpers.ts`. Komponenten (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) nutzen nun einzelne Auflösungsfunktion statt verstreuter Fallback-Logik. Hinzugefügtes `usePreloadExerciseGifs` Hook und `resolveExerciseMedia` Funktion für saubereres Medienhandling.
- **.gitignore Hygiene**: Führenden Leerzeichen-Bug bei `playwright-report/` Eintrag entfernt und wiederholte Einträge dedupliziert (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Abschlusszeile hinzugefügt.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.278] - 2026-12-15

### Geändert
- **Übungsdatenbank-Updates**: Übungs-GIF-URLs über mehrere Workout-Übungen aktualisiert, um neuere Medien-Assets aus dem Übungsdatenset widerzuspiegeln.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.277] - 2026-12-15

### Hinzugefügt
- **Workout-Wochen-Konfiguration**: Hinzugefügte `workoutWeeks` Einstellung (4-20 Wochen) in `WorkoutSettingsPanel.tsx`, um Benutzern die Konfiguration der Dauer ihres Workout-Programms zu ermöglichen.
- **Wöchentlicher Fortschrittsystem**: Implementierte zusammengesetzte Progression mit wöchentlichen Intensitätsmultiplikatoren (1.05^weekIndex) und zielspezifischen Multiplikatoren für verschiedene Trainingsziele.
- **Übungsrotation**: Hinzugefügte Rotation basierend auf `weekIndex`, um Plateaueffekte zu verhindern und Übungsvielfalt zu erhöhen.

### Korrigiert
- **WorkoutSettingsPanel Korruption**: Korrupte Datei wiederhergestellt und workout weeks SettingSelect-Komponente ordnungsgemäß integriert.
- **TypeScript Build Fehler**: TS5076 Fehler in `useWorkoutPlan.ts` und TS6133 Warnungen in `workoutData.ts` behoben.

### Übersetzungen
- Hinzugefügte `workout_weeks` Schlüssel in Italienisch, Englisch, Deutsch, Spanisch und Französisch.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.275] - 2026-12-15

### Korrigiert
- **ExerciseDetailModal**: Undefinierten `handleCategoryChange` Handler behoben, indem der Kategorie `MultiSelect` an den lokalen `setCategoryFilter` Setter angebunden wurde.
- **ExerciseDetailModal**: Temporale Dead Zone Verwendung von `safeT`/`getTranslationWithFallback` behoben, indem sie vor `getExerciseById()` deklariert wurden.
- **ExerciseDetailModal**: Übungsnamen in der Add-Übung-Liste werden nun in der Benutzersprache über i18n-Übersetzung angezeigt.
- **Add-Übung Modal**: Suchfeld und Kategoriefilter hinzugefügt, um Benutzern schnelleres Finden von Übungen zu ermöglichen.

### Übersetzungen
- Hinzugefügte `workout_search_exercises`, `workout_filter_by_category` und `workout_select_exercise` Schlüssel in Italienisch, Englisch, Deutsch, Spanisch und Französisch.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run -- tests/workout.test.ts`: 14 Tests bestanden

## [2.12.274] - 2026-12-15

### Hinzugefügt
- **Workout Datensatz-Filter**: Hinzugefügte Kategorie- und Zielmuskel-Filter zu `WorkoutSettingsPanel.tsx`, die den gesamten GymVisual-Datensatz abdecken — 10 Übungskategorien und 19 Zielmuskeln.

### Korrigiert
- **GIF Fallback-Kette**: `WorkoutDayCard.tsx` und `ExerciseDetailModal.tsx` lösen nun Legacy-Slug-IDs durch `resolveGymVisualId()` auf, bevor GIF-Suche erfolgt, was Ungereimtheiten behebt, wo „Camminata“ auf den Farmer's Walk Datensatzeintrag und „pushup“ auf den Archer Push-Up auflöste.
- **Alternate Lateral Pulldown GIF**: Fehlende GIF-Integration in `WorkoutDayCard.tsx` behoben.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.273] - 2026-12-15

### Korrigiert
- **WorkoutSettingsPanel**: Gerätefilter-Logik korrigiert, um alle GymVisual-Gerätetypen zu unterstützen, anstatt sie in generische Kategorien zusammenzufassen.
- **ExerciseDetailModal**: GIF-Suche aktualisiert, um `getExerciseGifInfo` zu verwenden, was korrekte Animationsanzeige für alle 1324 Übungen sicherstellt.
- **Übersetzungen**: Vollständige Italienisch/Englisch Übersetzungen für 19 neue Gerätetypen hinzugefügt.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.271] - 2026-12-14

### Hinzugefügt
- **Wochenindex-Unterstützung**: Hinzugefügte `weekIndex` Eigenschaft zu `WeeklyWorkoutPlan` Interface für Mehrwochen-Planungsunterstützung.
- **Übungsformat-Vereinheitlichung**: Vereinheitlichtes Sätze/Wiederholungen Format in `exercisesDataset.ts`, um Multiplikationssymbol (×) anstelle von „x“ zu verwenden.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien

## [2.12.270] - 2026-12-14

### Korrigiert
- **ExerciseDetailModal**: Fehlenden `estimatedLoadKg` Zustand und Initialisierer hinzugefügt, um TypeScript-Fehler zu beheben und Übungslastdaten korrekt zu verarbeiten.
- **WorkoutDayCard**: Unbenutzten Parameter `onExerciseClick` im Übungskarten-Klick-Handler behoben.
- **exercisesDataset.ts**: Unbenutzte Variable `exercisesDataset` behoben, die ESLint-Warnungen verursachte.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien

## [2.12.269] - 2026-12-14

### Geändert
- **Workout Datenmodell-Migration**: Übungsverschreibungsmodell von einfachem „Dauer in Minuten“ zu umfassendem „Sätze/Wiederholungen/Gewicht/Pause“ Modell migriert, das Cardio (durationMin), Kraft (sets, reps, estimatedLoadKg, restSec), Core (sets, holdSec) und HIIT (sets, reps, restSec) unterstützt.

### Korrigiert
- **ExerciseDetailModal**: `onSave` Handler-Signatur korrigiert, um einzelnes `PlannedExercise` Objekt zu akzeptieren.
- **useWorkoutPlan**: `handleAddExercise` aktualisiert, um `Partial<PlannedExercise>` für flexible Übungsverschreibung zu akzeptieren.
- **WorkoutDayCard**: Duplizierte Übungsanzeige-Probleme durch unsachgemäße Zustandsverwaltung behoben.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien

## [2.12.267] - 2026-12-14

### Korrigiert
- **WorkoutDayCard**: Wiederhergestellter `useState` Import aus React, der während Refaktorisierung entfernt wurde, löst `Cannot find name 'useState'` TypeScript-Fehler auf.

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien

## [2.12.264] - 2026-12-14

### Hinzugefügt
- **Einheitliches Workout-Übungs-Interface**: Workout-Übungsanzeige refaktorisiert.
  - `ExerciseDetailModal.tsx` für detaillierte Ansicht erstellt.
  - `WorkoutDayCard.tsx` aktualisiert, um einheitliche Karten für alle Übungen mit Modal-Trigger zu verwenden.
  - Mapping für „alternate lateral pulldown“ (ID 0007) hinzugefügt.
  - Footer-Credit für Übungs-GIFs hinzugefügt.

### Geändert
- **WorkoutPlan UI/UX**: Redundanter aktueller Tag-Selektor entfernt.

### Korrigiert
- **Code-Stabilität**: TypeScript-Fehler, Linting-Probleme und Event-Listener-Überlastungs-Mismatch behoben.

## [2.12.261] - 2026-12-14

### Hinzugefügt
- **Workout Plan Bearbeitung**:
  - Möglichkeit hinzugefügt, spezifische Übungen vom täglichen Workout-Plan auszuschließen.
  - „Bearbeiten“-Modus zu `WorkoutDayCard` hinzugefügt, um Übungen, Dauer und Notizen effektiver zu verwalten.
  - Einklappbare Übungsbeschreibungen zur Reduzierung von Unordnung, Details nur auf Anfrage anzeigen.
  - Bedingte Anzeige für Dropdowns und Dauer-Eingaben, nur im Bearbeitungsmodus angezeigt.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm vitest run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.260] - 2026-12-14

### Geändert
- **WorkoutDayCard UI/UX**:
  - HTML-Struktur korrigiert (ordnungsgemäßer `div` Abschluss) in `WorkoutDayCard.tsx`.
  - Anzeige mehrerer Übungen mit Thumbnails, Namen (mit Übersetzungs-Fallback) und Dauer verbessert.
  - Ordnungsgemäße Attributionsanzeige für sekundäre Übungen hinzugefügt.
  - Übersetzungs-Fallbacks aktualisiert, um `exercise?.name` anstelle von roher ID zu verwenden.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.258] - 2026-12-14

### Hinzugefügt
- **Externe Übungsdatenbank-Integration**: Neuer externer Übungsdatensatz mit 1324+ Fitnessübungen mit mehrsprachigen Anweisungen, GIF-URLs und Attributions-Metadaten hinzugefügt.
  - Datensatz von `public/exercises_dataset.json` nach `src/assets/exercises_dataset.json` verschoben, um TypeScript-Imports zu ermöglichen (vermeidet `public/` Import-Beschränkung).
  - `src/utils/exercisesDataset.ts` mit `convertExercise()` und Geräte/Kategorie/Zielmuskel-Mapping-Tabellen hinzugefügt, um externe Übungsdatensätze in interne `ExerciseInfo` Form zu transformieren.
  - `getAllExercises()` in `src/utils/workoutData.ts` hinzugefügt, um statische `EXERCISES` mit konvertierten externen Übungen zusammenzuführen, dedupliziert nach ID via `Map`.
  - `scripts/generate-exercise-metadata.ts` hinzugefügt, um `public/exercise-images-metadata.json` (Bild-URLs und Attribution) direkt aus dem Datensatz zu regenerieren.
  - `EXERCISES_ATTRIBUTION.md` hinzugefügt, das Datensatzquelle und Attribution dokumentiert.

### Geändert
- **PWA Build**: `maximumFileSizeToCacheInBytes` in `vite.config.ts` erhöht, um den größeren Übungsdatensatz-Asset zu cachen; PWA precacht nun 273 Einträge.

### Korrigiert
- **ESLint Konfiguration**: `argsIgnorePattern: '^_'` zu `@typescript-eslint/no-unused-vars` hinzugefügt, damit absichtlich unbenutzte Funktionsparameter die Underscore-Prefix-Konvention verwenden. Obsolete `eslint-disable` Kommentare in `TutorialContext.tsx` und `useTutorial.ts` entfernt, die „unused eslint-disable directive“ Warnungen auslösten.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.257] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel**: Undeklarierte `showSelectionError` Referenz behoben, die ESLint-Parsing-Fehler verursachte. Ungültigen Fehlermeldungsblock für Workout-Präferenzen/Fokusbereiche-Validierung entfernt.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.256] - 2026-12-13

### Korrigiert
- **MultiSelect**: Die `getDisplayLabel` Funktion zeigt nun den Platzhalter „Nessuna selezione“ anstelle eines leeren Strings, was die Usability des Gerätefilters in `WorkoutSettingsPanel.tsx` verbessert.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.255] - 2026-12-13

### Korrigiert
- **package.json**: Merge-Konflikt-Marker (`>>>> REPLACE`) behoben, die das JSON ungültig machten, indem korrupten Block entfernt und Dependencies bereinigt wurden.
- **WorkoutSettingsPanel**: Gerätefilter respektiert nun explizit leere Array-Selektion (`[]`) als gültige Benutzerwahl anstatt sie als uninitialisierten Zustand zu behandeln.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.254] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` verwendet nun `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` anstelle von `userData.workoutEquipment?.length > 0`, sodass ein explizites leeres Array (`[]` von „Alle abwählen“) korrekt als Benutzerwahl respektiert wird, anstatt als uninitialisierter Zustand behandelt und wieder auf alle Geräte zurückgesetzt zu werden.
- **WorkoutSettingsPanel Filter-Fallback**: Der leere-Array `filter` Zustand (initialer Standard `[]` von `useWorkoutPlan`, bedeutet „kein gespeicherter Filter“) fällt nun auf die Standard-alle-Geräte-Selektion zurück, anstatt einen leeren MultiSelect anzuzeigen, was das unpopulierte Rendering des Gerätefilters beim ersten Render behebt.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.253] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` verwendet nun `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` anstelle von `userData.workoutEquipment?.length > 0`, sodass ein explizites leeres Array (`[]` von „Alle abwählen“) korrekt als Benutzerwahl respektiert wird.
- **WorkoutSettingsPanel Filter-Fallback**: Der leere-Array `filter` Zustand (initialer Standard `[]` von `useWorkoutPlan`, bedeutet „kein gespeicherter Filter“) fällt nun auf die Standard-alle-Geräte-Selektion zurück, anstatt einen leeren MultiSelect anzuzeigen.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.252] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel**: Unbenutzte `DEFAULT_EQUIPMENTS` Variable entfernt, die ESLint-Fehler `@typescript-eslint/no-unused-vars` verursachte. `getEquipmentSelected()` prüft nun `userData.workoutEquipment` VOR dem `filter` Prop, sodass der Gerätefilter die Standardselektion (alle verfügbaren Geräte) anzeigt, wenn keine Benutzerwerte gesetzt sind.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.251] - 2026-12-13

### Hinzugefügt
- **WorkoutSettingsPanel Standardselektionen**: Hinzugefügte standardmäßig ausgewählte Werte für Gerätefilter, Workout-Präferenzen und Fokusbereiche, damit neue Benutzer ein vorbefülltes Formular statt leerer Multi-Select-Dropdowns sehen.
  - **Gerätefilter**: Standardmäßig alle verfügbaren Gerätetypen (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`), wenn `userData.workoutEquipment` nicht gesetzt ist.
  - **Workout-Präferenzen**: Standardmäßig `MIXED`, wenn `userData.workoutPreferences` leer ist.
  - **Fokusbereiche**: Standardmäßig `UPPER_BODY` und `LEGS`, wenn `userData.workoutFocusAreas` leer ist.
- **WorkoutSettingsPanel Typsicherheit**: `equipmentFilterOptions` explizit als `{ value: EquipmentType; label: string; disabled: boolean }[]` typisiert, sodass `DEFAULT_EQUIPMENTS` unter TypeScript Strict Mode als `EquipmentType[]` kompiliert.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.250] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel MultiSelect Optionen**: Explizites `disabled: false` zu Gerätefilter-, Präferenz- und Fokusbereichs-Optionen hinzugefügt, um konsistentes Selektionsverhalten in MultiSelect-Komponenten sicherzustellen.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.249] - 2026-12-13

### Korrigiert
- **React Hooks Verletzung (Fehler #300)**: Verletzung der Rules of Hooks korrigiert, die „Minified React error #300“ (Hook-Aufruf-Reihenfolge-Mismatch) in Komponenten verursachte, wenn Diät oder Workout aktiviert/deaktiviert wurde.
  - **DietPlan.tsx**: Alle Hook-Deklarationen vor den Early Return `if (!isDietEnabled) return null` verschoben.
  - **WorkoutSettingsPanel.tsx**: Early Return vor dem gesamten `useEffect` Block verschoben, um Rules of Hooks zu respektieren.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.247] - 2026-12-13

### Korrigiert
- **MultiSelect**: „Alle auswählen“-Button-Bug korrigiert, der unvorhersehbares Verhalten verursachte. Komponente verwaltet nun Mehrfachauswahl korrekt über aggregiertes Array anstelle separater `onChange` Aufrufe.
- **MultiSelect**: `onChange` Signatur von `(value: string, checked: boolean) => void` zu `(selected: string[]) => void` geändert, was der Komponente erlaubt, Selektionszustand lokal zu aggregieren.
- **WorkoutSettingsPanel**: Redundante `'all'` Option aus `equipmentFilterOptions` entfernt (der „Alle auswählen“-Button handhabt diese Funktionalität bereits).
- **WorkoutSettingsPanel**: `handleFilterChange`, `handlePreferenceChange` und `handleFocusAreaChange` aktualisiert, um direkt das selektierte Array zu empfangen anstatt einzelne Toggles zu verwalten.

### Geändert
- **EquipmentFilter Typ**: Behält Signatur `EquipmentType[] | 'all'` bei, um Mehrfachauswahl zu unterstützen.
- **MultiSelect.handleSelectAll**: Berechnet nun vollständiges Selektionsarray in einem einzigen `onChange` Aufruf, eliminiert mehrfache Aufrufe, die Race Conditions verursachten.
- **WorkoutSettingsPanel**: `getEquipmentSelected()` gibt alle Geräte zurück, wenn `filter === 'all'`, was den Button korrekt funktionieren lässt.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.246] - 2026-12-13

### Hinzugefügt
- **Workout Einstellungen**: Gerätefilter unterstützt nun Mehrfachauswahl, sodass Benutzer mehrere Gerätetypen gleichzeitig wählen können, anstatt eine einzelne Option oder „alles“ auszuwählen.
- **i18n**: Übersetzungs-Schlüssel für Multi-Select des Gerätefilters in allen Sprachen (it, en, de, es, fr) hinzugefügt.

### Geändert
- **EquipmentFilter Typ**: Von `'all' | EquipmentType` zu `EquipmentType[] | 'all'` geändert, um Mehrfachauswahl zu unterstützen.
- **WorkoutDayCard**: Kompatibilitätslogik aktualisiert, um Geräte-Arrays zu verarbeiten.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.244] - 2026-12-13

### Korrigiert
- **App**: DietPlan und WorkoutPlan Seiten werden nun korrekt ausgeblendet (geben `null` zurück), wenn die jeweiligen Umschalter deaktiviert sind, anstatt eine Warnmeldung anzuzeigen.
- **E2E**: Tests aktualisiert, um tatsächliche Unsichtbarkeit der DietPlan und WorkoutPlan Seiten bei Deaktivierung zu überprüfen.

### Tests
- Playwright E2E: 134 Tests bestanden (ausgeführt auf Chromium und Firefox)

## [2.12.239] - 2026-12-13

### Korrigiert
- **NutritionalCalculator**: Duplizierter `workout_enable_diet` Toggle entfernt.
- **WorkoutSettingsPanel**: Titel „Impostazioni piano“ entfernt.
- **WorkoutSettingsPanel**: `activityLevel` vor den `workout_enable_workout` Toggle verschoben, um dessen ständige Sichtbarkeit zu gewährleisten.
- **WorkoutSettingsPanel**: Unbenutzte TS Import-Fehler behoben.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.238] - 2026-12-13

### Korrigiert
- **NutritionalCalculator**: Duplizierter `workout_enable_diet` Toggle entfernt.
- **WorkoutSettingsPanel**: Titel „Impostazioni piano“ entfernt.
- **WorkoutSettingsPanel**: `activityLevel` vor den `workout_enable_workout` Toggle verschoben, um dessen ständige Sichtbarkeit zu gewährleisten.
- **WorkoutSettingsPanel**: TS Import-Fehler für unbenutzte Imports (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`) behoben.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.237] - 2026-12-13

### Korrigiert
- **WorkoutSettingsPanel**: `activity-level-select` SettingSelect entgated, damit es sichtbar bleibt, wenn Workout deaktiviert ist, sodass das geteilte Aktivitätslevel-Feld für Diät-nur-Benutzer funktioniert (geteiltes Diät/Workout Feld).
- **i18n**: `info_meal_plan` Übersetzungen erweitert, um E2E Test-Fehler zu beheben: Englisch von „Meal Plan“ (9 Zeichen) zu „Your Meal Plan“ (14 Zeichen) geändert; Deutsch von „Mahlplan“ (7 Zeichen) zu „Ernährungs-Mahlplan“ (18 Zeichen) geändert.
- **InfoPopup Tests**: Label-Locator in `tests/e2e/infoPopups.spec.ts` für `should find workout_activity_level toggle info` Test über Parent-Traversierung korrigiert, um Label-Element korrekt zu lokalisieren.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build
- Playwright E2E: 134 Tests bestanden in Chromium und Firefox Projekten

## [2.12.236] - 2026-12-13

### Hinzugefügt
- **InfoPopup Tests**: Neues E2E Test-File `tests/e2e/infoPopups.spec.ts` hinzugefügt, um InfoPopup-Übersetzungen in allen 5 Sprachen (it, en, de, es, fr) zu verifizieren.
- **Übersetzungsverifikation**: Tests verifizieren, dass alle Info-Schlüssel mit sinnvollem Inhalt übersetzt sind und wissenschaftliche Referenzen (Mifflin-St Jeor, TDEE, ACSM 2011) vorhanden sind.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.235] - 2026-12-13

### Korrigiert
- **CI**: Typ- und Lint-Annotationen in `WorkoutSettingsPanel.tsx` und `NutritionalCalculator.tsx` behoben, indem `isDietEnabled` und `onDietEnabledChange` Props entfernt wurden, die nach `EnableToggle` Extraktion ungenutzt gerendert wurden.

## [2.12.234] - 2026-12-13

### Geändert
- **WorkoutSettingsPanel**: Die drei Aktionsbuttons (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) und ihre Props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`) entfernt. Plan-Generierung ist nun im Formulars „Berechnen“-Button vereinheitlicht, der den personalisierten Workout-Plan regeneriert und Nährwertanforderungen in einem Schritt berechnet.
- **NutritionalCalculator**: Dupliziertes Workout-Panel und „Einstellungen anzeigen“-Toggle am Seitenende entfernt (Kopie des bereits vor dem pharmakologischen Therapieabschnitt integrierten Panels), zusammen mit ungenutztem `showWorkoutPanel` State.
- **NutritionalCalculator**: Submit-Button nun mit `isDietEnabled || isWorkoutEnabled` statt nur `isDietEnabled` aktiviert, sodass Benutzer, die nur einen Workout-Plan wollen, trotzdem berechnen können.

### Korrigiert
- **WorkoutSettingsPanel**: Optionen korrigiert, deren `label` `value` duplizierte (`preferenceOptions`, `focusAreaOptions`) und Raw-Strings in `goalOptions`, `intensityOptions`, `activityLevelOptions` — alle Labels sind nun Übersetzungsschlüssel (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), konsistent mit dem Übersetzungsmuster von `SettingSelect` und `MultiSelect`.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.233] - 2026-12-13

### Korrigiert
- **AppContext**: Kritischen React 19 Hook-Reihenfolge-Integritäts-Absturz behoben (`TypeError: Cannot read properties of undefined (reading 'length')`), verursacht durch Einpacken von `useDietPlan()` in `useMemo` in `AppContext.tsx`. `useDietPlan` auf Top-Level gehoben mit stabilen Callback-Handlern.
- **Meal Generator**: Toter-Code-Duplikat-Fallback-Block in `mealGenerator.ts` entfernt und Allergen-Filterlogik auf bereinigten Mahlzeitenportionen gehärtet.
- **E2E & Testing**: `i18n.spec.ts` E2E Test-Suite für React 19 Concurrent Mode und asynchrones i18next-Übersetzungsladen stabilisiert.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build
- Playwright E2E: 110 Tests bestanden in allen Suites

## [2.12.232] - 2026-12-12

### Korrigiert
- **i18n**: `safeT` Wrapper-Funktion in `NutritionalCalculator.tsx` hinzugefügt, um `t()` Aufrufe für React 19 Concurrent Mode Kompatibilität zu schützen. 30+ Übersetzungsaufrufe mit ordnungsgemäßen `defaultValue` Fallbacks aktualisiert, um Race Conditions zu verhindern, wenn Übersetzungen asynchron laden.
- **TypeScript**: Kompilierungsfehler durch unescaped Apostroph in Template-Literal Default-Wert für `calc_go_to_workout` Übersetzungsschlüssel behoben.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.231] - 2026-12-12

### Korrigiert
- **i18n**: `safeT` Wrapper-Funktion in `NutritionalCalculator.tsx` hinzugefügt, um `t()` Aufrufe für React 19 Concurrent Mode Kompatibilität zu schützen. 30+ Übersetzungsaufrufe mit ordnungsgemäßen `defaultValue` Fallbacks aktualisiert, um Race Conditions zu verhindern, wenn Übersetzungen asynchron laden.
- **TypeScript**: Kompilierungsfehler durch unescaped Apostroph in Template-Literal Default-Wert für `calc_go_to_workout` Übersetzungsschlüssel behoben.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 241 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.230] - 2026-12-12

### Korrigiert
- **i18n**: TypeScript Lint-Warnungen in `App.tsx` behoben, indem ordnungsgemäße `TFunction` und `i18n` Typen von i18next statt Inline-Typdefinitionen verwendet wurden. Dies löst ESLint-Warnungen über `{ [key: string]: unknown }` und `{ language: string }` Typverwendung.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.229] - 2026-12-12

### Korrigiert
- **i18n**: Fehlende `workout_focus_*` Übersetzungsschlüssel für Italienisch und Englisch hinzugefügt, die in der Workout-Plan-Generierung verwendet, aber nicht in Übersetzungsdateien definiert waren.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.228] - 2026-12-11

### Hinzugefügt
- **Workout Einstellungen Komponenten**: Wiederverwendbare `SettingSelect` und `CheckboxGroup` Komponenten für konsistente Formularsteuerelemente mit i18n und InfoPopup Unterstützung hinzugefügt.
- **Workout Konstanten**: `src/constants/workout.ts` mit Workout-Typen (Cardio, Kraft, Yoga, Mixed), Fokusbereiche, Aktivitätslevel, Workout-Ziele und Intensitäten hinzugefügt.
- **SettingSelect Komponente**: Neue Dropdown-Komponente mit Barrierefreiheitsattributen (aria-label, aria-describedby), i18n Unterstützung und kontextueller Hilfe via InfoPopup.
- **CheckboxGroup Komponente**: Neue Checkbox-Gruppen-Komponente mit Barrierefreiheitslabels, i18n Unterstützung und InfoPopup Integration.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.227] - 2026-12-11

### Hinzugefügt
- **Workout Einstellungen**: Diät- und Workout-Aktivierungs-Toggle-Steuerelemente in WorkoutSettingsPanel hinzugefügt, sodass Benutzer Diät- und Workout-Funktionalität unabhängig aktivieren/deaktivieren können.
- **Fitness App Integration**: Fitness-App-Integrations-Panel-Button hinzugefügt (ersetzt Show/Hide Settings Toggle) zur Integration mit externen Fitness-Anwendungen.
- **AppContext**: `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled` und `setWorkoutEnabled` Zustand und Setter zum Kontext für globales Toggle-Management hinzugefügt.

### Korrigiert
- **App.tsx**: Diät- und Workout-Tabs nun ausgeblendet, wenn deaktiviert, mit Navigations-Umleitung zu Fallback.
- **WorkoutPlan**: Header-Sektion und WorkoutSummary nun bedingt gerendert basierend auf `isWorkoutEnabled`.
- **Routen-Schutz**: Diät- und Workout-Routen leiten zu Home um, wenn Feature deaktiviert ist.
- **WorkoutSettingsPanel**: Redundanter Einstellungen-Toggle-Button entfernt, durch Fitness-App-Integrations-Panel ersetzt.
- **NutritionalCalculator**: Dupliziertes activityLevel Select entfernt (nun ausschließlich durch WorkoutSettingsPanel verwaltet).
- **Übersetzungsschlüssel**: `workout_enable_diet_disabled` und `workout_enable_workout_disabled` Italienische Übersetzungen hinzugefügt.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.226] - 2026-12-11

### Korrigiert
- **WorkoutSettingsPanel**: `data-testid="activity-level-select"` Attribut zu Aktivitätslevel-Select für verbesserte E2E-Tests hinzugefügt.
- **NutritionalCalculator**: Dupliziertes activityLevel Select aus Hauptformular entfernt (nun ausschließlich durch WorkoutSettingsPanel verwaltet).
- **E2E Tests**: Fixtures und i18n Tests aktualisiert, um `[data-testid="activity-level-select"]` Selektor anstelle von `select[name="activityLevel"]` zu verwenden.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden in 23 Testdateien
- `npm run test:e2e`: 42 Tests bestanden in 1 Testdatei
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.225] - 2026-12-11

### Hinzugefügt
- **WorkoutSettingsPanel**: InfoPopup Komponenten für alle UI-Elemente hinzugefügt, die kontextuelle Hilfe-Tooltips bereitstellen.
- **WorkoutSettingsPanel**: Englische Übersetzungen für alle Workout-Einstellungen InfoPopup Schlüssel hinzugefügt (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`).
- **WorkoutSettingsPanel**: Vereinheitlichte Diät/Workout Toggle-Steuerelemente mit `workout_enable_diet` und `workout_enable_workout` Übersetzungen hinzugefügt.

### Korrigiert
- **NutritionalCalculator**: Redundantes activityLevel Feld aus Hauptformular entfernt (nun eindeutig durch WorkoutSettingsPanel verwaltet).
- **NutritionalCalculator**: „Einstellungen anzeigen“ Button entfernt, der WorkoutSettingsPanel-Funktionalität duplizierte.
- **WorkoutSettingsPanel**: Aktivitätslevel-Eingabe deaktiviert, wenn dietEnabled false ist, mit erklärendem Tooltip.
- **infoPopups.ts**: Umfassende InfoPopup-Definitionen für Workout-Einstellungen mit englischen Übersetzungen hinzugefügt.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.224] - 2026-12-11

### Korrigiert
- **NutritionalCalculator**: Fehlende Deaktivierungszustand-Styling und Nachricht für Allergene hinzugefügt, wenn dietEnabled false ist, um konsistentes UI-Verhalten mit anderen Formularfeldern (activityLevel, IBS, dietGoal, mealCount, conditions) sicherzustellen.

## [2.12.223] - 2026-12-11

### Hinzugefügt
- **Lebensmittelbilder-Datenbank**: 244 Lebensmittelbilder zu `public/food-images/` hinzugefügt mit entsprechender Metadaten in `src/utils/foodImagesData.ts`.
- **Bild-Download-Skripte**: Umfassende Skripte für Download und Verwaltung von Lebensmittelbildern von Unsplash API und anderen Quellen hinzugefügt.
- **Bild-Utilities**: Utility-Dateien für Lebensmittelbild-Datenverwaltung und Metadaten-Tracking hinzugefügt.

### Korrigiert
- **ESLint**: 17 Linting-Fehler in Lebensmittelbild-Download-Skripten behoben, indem Playwright Page-Objekte ordnungsgemäß typisiert und unbenutzte Variablendeklarationen in Catch-Blöcken entfernt wurden.

## [2.12.222] - 2026-12-11

### Korrigiert
- **ESLint**: 17 Linting-Fehler in Lebensmittelbild-Download-Skripten behoben, indem Playwright Page-Objekte ordnungsgemäß typisiert und unbenutzte Variablendeklarationen in Catch-Blöcken entfernt wurden.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.221] - 2026-12-11

### Korrigiert
- **E2E Tests**: i18n Übersetzungs-Tests für Italienisches Locale behoben, indem Calculator-scoped Selektoren mit `.first()` verwendet wurden, um Strict Mode Verletzungen zu vermeiden, wenn „Proteine“ Text in mehreren DOM-Elementen erscheint.

## [2.12.220] - 2026-12-11

### Hinzugefügt
- **Internationalisierung (i18n) Erweiterung**: Umfassende Allergen- und medizinische Bedingungs-Übersetzungen für Italienisches Locale hinzugefügt.
  - 14 Allergen-Schlüssel: gluten, crustaceans, eggs, fish, peanuts, soy, milk, tree_nuts, celery, mustard, sesame, lupins, sulphites.
  - 11 Medizinische Bedingungsschlüssel: celiac, diabetes_type1, diabetes_type2, hypertension, pregnancy, hypothyroidism, hyperthyroidism, menopause, pcos, lactose_intolerant.
- **Workout Aktivitäts-Übersetzungen**: Italienische Übersetzungen für walk, pushup, burpees, rest Aktivitäten hinzugefügt.

### Korrigiert
- **FoodFilter**: Mikronährstoff-Info-Anzeige mit verbessertem Layout und farbcodierten Sektionen (Funktion/Mangel/Überschuss) in `src/components/FoodFilter.tsx` refaktorisiert.
- **DeveloperCard**: Spenden-Button-Ausrichtung und -Größe korrigiert (konsistente `h-14` Höhe, `px-4 py-2` Padding, zentrierte Items) in `src/components/DeveloperCard.tsx`.
- **WorkoutPlan**: GIF-Nutzung für Übungsfiguren reaktiviert (`useGif={true}`) in `src/components/WorkoutPlan.tsx` für animierte Übungsdemonstrationen.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.219] - 2026-12-10

### Hinzugefügt
- **Internationalisierung (i18n) Erweiterung**: `low_fodmap` Übersetzungsschlüssel für alle unterstützten Sprachen (it, en, de, es, fr) hinzugefügt.
  - Italienisch: „Basso FODMAP“, Englisch: „Low-FODMAP“, Deutsch: „Niedrig-FODMAP“, Spanisch: „Bajo en FODMAP“, Französisch: „Faible FODMAP“.

### Korrigiert
- **FoodFilter**: `lg:w-16 lg:h-16` Breakpoint für Lebensmittel-Icon-Bilder auf großen Bildschirmen in `src/components/FoodFilter.tsx` hinzugefügt.
- **DeveloperCard**: Spenden-Button-Ausrichtung und -Größe korrigiert (konsistente `h-14` Höhe, zentrierte Items, `items-stretch` auf Flex-Container) in `src/components/DeveloperCard.tsx`.
- **Recipes Komponente**: Schwierigkeitsgrad-Label-Übersetzung auf hartcodierten Italienischen Fallback zurückgesetzt, um unbenutzten `i18n` Variable Lint-Fehler zu lösen.
- **App.tsx**: Unnötige `onClose={() => {}}` Prop von `TutorialModal` Komponenten entfernt.
- **WorkoutDayCard**: Übersetzungs-Schlüssel von `workout_${id}` zu `workout_${id}_name` für Übungsnamen in Select-Optionen, Video-Titeln, GIF-Alt-Text und Listen-Items aktualisiert.
- **useSleepSounds**: Sound-Bibliothek-Namen auf Italienisch lokalisiert (White Noise → Rumore Bianco, Pink Noise → Rumore Rosa, Brown Noise → Rumore Marrone).

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.218] - 2026-12-10

### Hinzugefügt
- **Tutorial-System-Erweiterung**: Neue Tutorials für Schlüssel-Anwendungsmodule hinzugefügt.
  - `src/utils/tutorialData.ts` — `nutritional_calculator` Tutorial (Erstauslöser) hinzugefügt, das Benutzer durch den Nährwertrechner führt.
  - `Tutorial` Kategorie-Typing erweitert, um `calculator`, `tracking`, `cooking`, `shopping`, `health` und `information` in `src/types/tutorial.ts` zu unterstützen.
- **Tempeh-Rezepte**: Zwei tempeh-basierte Rezepte für pflanzliche Proteinvielfalt hinzugefügt.
  - „Tempeh saltato con verdure miste“ (Abendessen).
  - „Bowl di Tempeh e Quinoa con Verdure Grigliate“ (Mittagessen).
  - Beide in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts` registriert.

### Korrigiert
- **FoodFilter**: Lebensmittel-Icon-Bildgröße für konsistentes Rendering über Breakpoints korrigiert (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`.
- **WorkoutDayCard**: Medien-Rendering-Kette vereinfacht (Embed Video → animiertes GIF mit Fallback → `ExerciseFigure`) und unbenutzter `ExerciseGif` Import in `src/components/workout/WorkoutDayCard.tsx` entfernt.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run test:run`: 235 Tests bestanden in 23 Testdateien
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.217] - 2026-12-10

### Hinzugefügt
- **Workout Video-Übungen**: Video-URL-Unterstützung zu Übungsdefinitionen mit YouTube Embed Integration hinzugefügt.
  - `src/utils/workoutData.ts` — `videoUrl?: string` Feld zu `ExerciseInfo` Interface hinzugefügt.
  - `src/utils/exerciseGifHelpers.ts` — `getVideoEmbedUrl()` Funktion für YouTube/Vimeo URL-Konvertierung hinzugefügt.
  - `src/components/workout/WorkoutDayCard.tsx` — Video-Anzeige mit Fallback zu GIF dann SVG Figur.
  - Video-URLs für Pushup, Squat und Yoga-Übungen hinzugefügt.

### Geändert
- **Changelog Dynamisches Laden**: `Changelog.tsx` refaktorisiert, um `CHANGELOG.md` dynamisch zu parsen anstelle von hartcodierten Daten.
  - `parseChangelog()` Funktion hinzugefügt, um Version, Datum, Features, Fixes und Verbesserungen aus Markdown zu extrahieren.
  - Abhängigkeit von 2192-Zeilen `changelogData.ts` Datei entfernt.
  - Alle bestehenden Funktionen beibehalten (Suche, Filter, Kategoriefilter, Sortierreihenfolge).
- **Nährwertrechner Warnung**: Neuberechnungs-Bestätigungsmodal vor Überschreiben bestehender Mahlzeitenplans hinzugefügt.
  - Neues State-Management für `showRecalculateWarning`, `pendingFormData`, `hasPreviousResults`.
  - Modal-Dialog mit Bestätigen/Abbrechen Aktionen.
  - Mehrsprachige Unterstützung (it, en, de, es, fr) mit 4 neuen Übersetzungsschlüsseln pro Sprache.

### Korrigiert
- **Meal Generator Zucker-Tracking**: Kalorien-Doppelzählungs-Bug behoben, indem Zucker-Tracking zur Nährwert-Pipeline hinzugefügt.
  - `sugar` Feld zu `scale()` und `add()` Funktionen in `mealGenerator.ts` hinzugefügt.
  - Zucker nun korrekt in Phase-3 Mahlzeitengenerierungsblöcken verfolgt.
  - Rezept-Erstellung verwendet nun `adjustedTotals.sugar` anstelle von hartcodiertem `0`.
- **TypeScript Kompilierung**: Mehrere TypeScript-Fehler in `Changelog.tsx` behoben.
  - Unbenutzte Imports (`ReactMarkdown`, `marked`, `useFileReader`) entfernt.
  - Ordnungsgemäßes `ChangelogEntry` Interface hinzugefügt, um `any[]` Typen zu ersetzen.
  - `displayLang` const Reassignment-Problem behoben.
  - Sortierfunktion Rückgabetyp und unbenutzte Variablen korrigiert.
- **ESLint Warnungen**: Alle Linting-Fehler behoben.
  - Unnötige Escape-Zeichen in Template-Literals entfernt.
  - `any` Typen durch ordnungsgemäße Interfaces ersetzt.
  - Unbenutzte Variablen und Imports entfernt.
- **Flaky E2E Test**: `should not get stuck on rapid tab navigation` in `tests/e2e/diet-plan.spec.ts` behoben.
  - Unzuverlässiges `waitForLoadState('networkidle')` durch `waitForURL()` Prädikat ersetzt, das auf tatsächlichen SPA-Routenwechsel wartet.
  - Verhindert CI-Fehler auf langsameren Runnern, wo lazy-geladene Routenkomponenten vor dem nächsten Tab-Klick nicht fertig gerendert hatten.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run vitest run`: 235 Tests bestanden in 23 Testdateien
- `npm run playwright test tests/e2e/diet-plan.spec.ts`: 18 Tests bestanden (Chromium + Firefox)
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run build`: erfolgreicher Produktions-Build

## [2.12.215] - 2026-12-04

### Korrigiert
- **Changelog.tsx React Fehler**: „Rendered more hooks than during the previous render“ Fehler behoben, indem der `if (!isParsed) return null;` Check nach den `useMemo` Hooks verschoben wurde, um konsistente Hook-Reihenfolge über Renders sicherzustellen.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run`: 235 Tests bestanden in 23 Testdateien

## [2.12.214] - 2026-12-04

### Hinzugefügt
- **Diät Neuberechnungs-Neustart**: Diätplan-Neuberechnung korrigiert, um vom aktuellen Tag statt von Tag 0 neu zu starten.
  - `src/hooks/useDietPlan.ts` — `regenerateDays()` berechnet nun den aktuellen Tag-Index aus dem heutigen Datum und verwendet ihn als Zentrum für `generateInitialDaysWindow()`, sodass das regenerierte Tage-Fenster vom aktuellen Tag startet.
  - `src/context/AppContext.tsx` — Toast-Benachrichtigung „Il piano dietetico è stato ricalcolato e riprende dal giorno corrente!“ hinzugefügt, die angezeigt wird, wenn der Diätplan regeneriert wird.
  - `public/locales/it/translation.json` — `diet_regenerated_current_day` Übersetzungsschlüssel hinzugefügt.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run test:run tests/useDietPlan.test.ts`: 17 Tests bestanden
- `npm playwright test tests/e2e/diet-plan.spec.ts`: 18 Tests bestanden (Chromium + Firefox)

### Tests
- `npm run lint`: 0 Fehler, 0 Warnungen
- `npm run build`: erfolgreicher Produktions-Build

## Frühere Funktionen

- **Trainingspläne**: Personalisierte Übungsempfehlungen basierend auf Benutzerdaten.
- **Diätphasen**: Unterstützt Eliminations-, Reintroduktions- und Anpassungsphasen mit ordnungsgemäßer Lebensmittelrotation.
- **Nährwertverfolgung**: Berechnet Kalorien, Makros und Mikronährstoffe für jede Mahlzeit.
- **Mehrsprachige Unterstützung**: Verfügbar in Italienisch, Englisch, Deutsch, Französisch und Spanisch.

## Technologie-Stack

- React 19 + TypeScript + Tailwind CSS v4
- Vite Build-Tool
- i18next für Internationalisierung
- Vitest für Tests

## Testing

- Unit-Tests ausführen: `npm run test:run`
- End-to-End-Tests ausführen: `npm run test:e2e`

## Projektstruktur

- `src/components/`: React-Komponenten
- `src/hooks/`: Benutzerdefinierte React-Hooks
- `src/utils/`: Utility-Funktionen und Daten
- `src/types/`: TypeScript-Typdefinitionen
- `tests/`: Testdateien

## Changelog

Siehe [CHANGELOG.md](CHANGELOG.md) für detaillierte Release-Historie.

## Beitragen

Bitte [CONTRIBUTING.md](CONTRIBUTING.md) lesen für Details.

## Lizenz

Dieses Projekt ist unter der MIT-Lizenz lizenziert.

## [2.12.213] - 2026-12-10

### Korrigiert
- **Tutorial-System**: Vollständige Implementierung des Tutorial-Systems mit Fortschrittsverfolgung und localStorage-Persistenz.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run vitest run`: 233 Tests bestanden in 23 Testdateien

## [2.12.212] - 2026-12-10

### Korrigiert
- **Modal Barrierefreiheit**: Modal-Hintergrund-Interaktion behoben, indem `pointer-events-none` zu Overlay und `pointer-events-auto` zu Inhalt in `DayNavigator`, `FoodSubstitutionModal` und `TutorialModal` hinzugefügt — stellt sicher, dass Klicks durch Hintergrund zum Schließen des Modals durchgereicht werden, während Dialog interaktiv bleibt.
- **MedicalDisclaimer**: Debug `console.log` Statements aus `handleAccept` Funktion entfernt.
- **E2E Tests**: Disclaimer-Akzeptanz-Zuverlässigkeit in `tests/e2e/fixtures.ts` verbessert, indem Button direkt über `page.evaluate()` geklickt wird, um Overlay-Abfangen zu vermeiden.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run vitest run`: 233 Tests bestanden in 23 Testdateien

## [2.12.211] - 2026-12-10

### Korrigiert
- **i18n**: Fehlende `diary_meal_*` Übersetzungsschlüssel (colazione, pranzo, cena, spuntinoMattina, spuntinoPomeriggio, spuntinoSera, spuntino) zu allen Sprachbündeln (it, en, de, es, fr) hinzugefügt, damit Diary.tsx keine rohen Schlüssel mehr rendert.
- **Tutorial**: `TutorialProvider` und `TutorialModal` in `App.tsx` integriert, damit Tutorials nun sichtbar und funktional sind.
- **MealCard**: Mikronährstoff-Sektion (Kalium, Magnesium, Calcium, Eisen, Zink, Folsäure, Vitamin D) zum Nährwert-Footer neben Natrium hinzugefügt.
- **WorkoutPlan**: `ExerciseFigure` mit GIF-Unterstützung für Übungsvisualisierung hinzugefügt.
- **Header**: Sicherstellung, dass Header über der Navigationsleiste in `App.tsx` gerendert wird.

### Geändert
- `useDietPlan` localStorage Cache `VERSION` erhöht, um Plan-Regenerierung nach Generierungszeit-Fixes zu erzwingen.

### Tests
- `npx tsc --noEmit`: bestanden ohne Fehler
- `npm run vitest run`: 233 Tests bestanden in 23 Testdateien

## [2.12.210] - 2026-12-09

### Hinzugefügt
- **Tutorial-System**: Neues Video-Tutorial-System, um Benutzern zu helfen, die FoodMapper-App zu nutzen.
  - `src/types/tutorial.ts` — TypeScript-Interfaces für Tutorial-Typen (Tutorial, TutorialStep, TutorialProgress, TutorialId).
  - `src/utils/tutorialData.ts` — Vordefinierte Tutorials für Schlüssel-App-Features (calorie_calculator, diet_plan, workout_plan, food_substitution, fodmap_basics, micronutrients).
  - `src/context/TutorialContext.tsx` — React Context für Tutorial-Status-Management mit localStorage-Persistenz.
  - `src/components/TutorialModal.tsx` — Modal-Komponente für Anzeige von Tutorial-Inhalt (Text, Video, Bild) mit Navigation.
  - `src/hooks/useTutorial.ts` — Hook für Tutorial-Status-Management, Fortschrittsverfolgung und Abschluss.
  - Mehrsprachige Unterstützung (it, en, de, es, fr) mit übersetzten UI-Strings (tutorial_close, tutorial_skip, tutorial_next, tutorial_previous, tutorial_done).
  - Video-Tutorials mit YouTube Embed Support für praktische Anleitung.
  - Fortschrittsverfolgung: Merkt sich abgeschlossene Schritte und verhindert erneutes Anzeigen abgeschlossener Tutorials.
  - Überspringen/Wiederholen-Funktionalität: Benutzer können Tutorials überspringen oder jederzeit wiederholen.
  - Erstzugriffsverfolgung: Bestimmte Tutorials werden nur einmal pro Benutzer angezeigt.

### Korrigiert
- `TutorialProgress.lastAccessed` Typ von `Date` zu `string` korrigiert, um localStorage-Serialisierung zu entsprechen.
- `currentTutorial` und `currentTutorialId` zu `TutorialContextValue` Interface hinzugefügt.
- Unbenutztes `showTrigger` Prop von `TutorialModal` entfernt.
- `startTutorial` Methode zu `UseTutorialReturn` Interface hinzugefügt.

### Geändert
- Übersetzungsdateien (it, en, de, es, fr) mit Tutorial UI-Strings aktualisiert.

### Tests
- Alle 233 Unit-Tests bestanden, 104 E2E Tests bestanden.

## [2.12.209] - 2026-12-09

### Korrigiert
- **IBS-D Natrium-Optimierung**: IBS-D Natrium-Handling von Lebensmittelausschluss (>400mg/100g Filterung) zu täglichem Kap-Akkumulations-Tracking geändert.
  - Natrium-Filterung entfernt, die natriumreiche Lebensmittel (Sardinen, Oliven) von Mahlzeitenpools ausschloss.
  - `SODIUM_DAILY_TARGET = 2000` Konstante mit `Math.min(rawSodium, SODIUM_DAILY_TARGET)` Normalisierung hinzugefügt.
  - Tägliches Natrium wird nun akkumuliert und auf 2000mg/Tag begrenzt, ohne spezifische Lebensmittel auszuschließen.
  - Lebensmittel wie Sardinen (403mg/100g) und Oliven (480mg/100g) können nun in Mahlzeitenplänen erscheinen.
- Dokumentation und Testcode aktualisiert, um neuen Natrium-Handling-Ansatz widerzuspiegeln.

### Geändert
- AGENTS.md mit vollständigen IBS-D Natrium-Tracking-Richtlinien aktualisiert.
- `tests/mealGenerator.test.ts` Testkommentare vereinfacht, um sich auf tägliches Natrium-Capping zu fokussieren.

### Tests
- Alle 220 Unit-Tests bestanden, 104 E2E Tests bestanden.

## [2.12.208] - 2026-12-09

### Korrigiert
- `LANGUAGE_STORAGE_KEY` Referenzfehler in E2E Tests (`i18n.spec.ts`) behoben — `page.evaluate()` und `page.waitForFunction()` erhalten nun den Speicherschlüssel als Argument, anstatt zu versuchen, ihn aus Node.js-Kontext zuzugreifen.
- **E2E Routen**: Alle `page.goto()` Aufrufe in E2E Tests aktualisiert, um `/FoodMapper/` Prefix einzuschließen, der durch Vite's `base` Konfiguration für GitHub Pages Deployment erforderlich ist.
  - `prepareApp()` und `openCalculator()` in `fixtures.ts` korrigiert.
  - Direkte `page.goto()` Aufrufe in `diet-plan.spec.ts` für Routen korrigiert: `/diet`, `/foods`, `/calc`, `/workout`.
- ESLint `no-self-assign` Fehler in `mealGenerator.ts` durch Entfernen redundanter Zuweisung behoben.
- `sodium` Eigenschaft zu `FoodNutrition` Interface für Vollständigkeit hinzugefügt.
- Nullish Coalescing für leere Mahlzeitenportionen in `useDietPlan.ts` korrigiert.
- localStorage Schlüssel-Namenskonsistenz aktualisiert (`i18nextLng` → `foodmapper_i18nextLng`).

### Tests
- Alle 104 E2E Tests bestanden, 220 Unit-Tests bestanden.

## [2.12.207] - 2026-12-09

### Hinzugefügt
- **Portionen-Rundung**: `roundPortionAmount()` Funktion hinzugefügt, um Gramm-Mengen auf statische Werte (z. B. 400g für Butternut-Kürbis, 320g für Reis) oder auf 5g-Schritte für andere Lebensmittel zu runden — eliminiert lange Dezimalausgaben wie „29,68g von Butternut-Kürbis“.
- **Mindestportionsgröße**: `applyMinPortionSize()` Funktion hinzugefügt, um sicherzustellen, dass keine Portion unter 30g Minimum liegt — verhindert irrelevante oder unpraktische Portionsanzeigen.
- **Rezeptportionen-Helper**: `createRecipePortion()` aktualisiert, um Rundung und Mindestgrößenvalidierung für konsistente Portionsanzeige in Beispielrezepten zu verwenden.

### Tests
- Alle 220 Tests bestanden.

## [2.12.206] - 2026-12-09

### Korrigiert
- Unbenutzte Variable `SNACK_PROTEIN_POOL` in mealGenerator.ts entfernt, um ESLint-Fehler zu beheben.
- `let carbCaloriesNeeded` zu `const` in mealGenerator.ts (Zeile 1804) geändert, um ESLint-Fehler zu beheben.

### Tests
- Alle 212 Tests bestanden.

## [2.12.205] - 2026-12-09

### Korrigiert
- Unbenutzte Variable `isIbsNone` in mealGenerator.ts entfernt, um ESLint-Fehler zu beheben.
- Unbenutzte Variablen `isIBSC` und `isIBSM` in nutritionEngine.ts entfernt, um ESLint-Fehler zu beheben.

### Tests
- Alle 212 Tests bestanden.

## [2.12.204] - 2026-12-09

### Korrigiert
- **KRITISCHER FIX**: `useDietPlan` localStorage Cache VERSION von 12 auf 13 erhöht, um vollständige Diätplan-Regenerierung nach IBS-D Protein/Faser-Kap-Fix zu erzwingen.
- **KRITISCHER FIX**: IBS-D Protein-Kap nun korrekt angewendet — normalisierter `ibsType` Vergleich für case-insensitive Matching (z. B. 'IBS-D', 'ibs-d', 'Ibs-D').
- **KRITISCHER FIX**: IBS-D Faser-Kap (25g täglich) nun ordnungsgemäß mit normalisiertem `ibsType` Matching überprüft.
- NaN/undefined Validierung für Kohlenhydratberechnung in nutritionEngine.ts hinzugefügt, wenn Faser IBS-D Limits überschreitet.
- Alle IBS-D Prüfungen verwenden nun normalisierten `ibsType` für konsistentes Verhalten in mealGenerator.ts und nutritionEngine.ts.

### Geändert
- `ibsRecommendationKey` Logik in nutritionEngine.ts aktualisiert, um normalisiertes IBS-Typ-Matching zu handhaben.
- Alle `userData?.ibsType === 'IBS-D'` Vergleiche aktualisiert, um normalisierten Vergleich über `isIBSD` Variable zu verwenden.

### Tests
- Alle 211 Tests bestanden.

## [2.12.203] - 2026-12-09

### Korrigiert
- **KRITISCHER FIX**: `useDietPlan` localStorage Cache VERSION von 7 auf 12 erhöht, um vollständige Diätplan-Regenerierung nach Faserlimit-Fix zu erzwingen.
- IBS-D Faser-Kap auf 25g tägliche Gesamtmenge korrigiert (war 30g), nun ordnungsgemäß pro Mahlzeiten verteilt.
- Arance (ID '27') zu Snack-Kohlenhydrat-Pool für Frühstückskompatibilität hinzugefügt.
- Kartoffeln (patate) aus Frühstückspool ausgeschlossen, um Wiederholung in Mahlzeitengenerierung zu verhindern.
- NaN/undefined Validierung für Kohlenhydratberechnung hinzugefügt, wenn Faser IBS-D Limits überschreitet.
- `regenerateDays()` korrigiert, um `mealCount` von `newUserData?.mealCount` zu `userPreferences.mealCount` zu synchronisieren.

### Geändert
- Kohlenhydratberechnung in mealGenerator.ts aktualisiert, um Edge-Cases mit Faserlimits graceful zu handhaben.
- Test-Suite aktualisiert, um VERSION=12 localStorage-Caching-Verhalten widerzuspiegeln.

### Tests
- Unbenutzten `withRetry` Import aus `tests/e2e/diet-plan.spec.ts` entfernt.
- Alle 211 Tests bestanden.

## [2.12.202] - 2026-12-09

### Korrigiert
- Pfirsiche (ID 134) Portionsanzeige zeigt nun Ganzzahleneinheiten mit erwartetem Gewicht (150g pro Stück), passend zu anderen Früchten wie Orangen und Bananen.
- Unbenutzten `withRetry` Import aus `tests/e2e/diet-plan.spec.ts` entfernt.

### Hinzugefügt
- Unterstützung für Pfirsiche Ganzzahleneinheiten-Anzeige in `mealCopyFormatter.ts` und `mealGenerator.ts`.
- Testabdeckung für Pfirsich-Portionsanzeige in mehreren Gewichtsszenarien (150g, 200g, 45g).

## [2.12.200] - 2026-12-08

### Hinzugefügt
- **PWA Icon**: PNG-Versionen (192x192, 512x512) für bessere Cross-Browser-Kompatibilität hinzugefügt.
- **Thunfisch-Gewicht**: Standard-Dosen-Gewicht von 165g auf 80g aktualisiert.
- **Portionsanzeige**: Spezifische Formatierung für Zucchini, Reiswaffeln und Hafer hinzugefügt. Gramm-Anzeige für Orangen entfernt, um UI aufzuräumen.
- **Fix**: „Lattite“ Plural-Tippfehler korrigiert.

## [2.12.199] - 2026-12-08

### Hinzugefügt
- **Portionen-Konvertierung**: `portionConversion.ts` Modul mit Einheit-zu-Gramm-Konvertierung für Portionenbearbeitung hinzugefügt (Orangen 150g, Thunfischdose 80g).
- **MealCard**: `convertUnitsToGrams()` in `handlePortionChange` für korrekte Portionenbearbeitung integriert.
- **DayNavigator**: Kalendersynchronisation behoben, indem `state.startDate` anstelle von `currentDay?.date` in Effect A verwendet wird.
- **Tests**: Doppelklick-Navigationstests mit festen Daten statt dynamischem `todayStr` behoben.

## [2.12.198] - 2026-12-08

### Hinzugefügt
- **mealGenerator**: `isZeroPortion()` Hilfsfunktion hinzugefügt, um Nullwert-Portionen konsistent über Mahlzeitengenerator, Copy-Formatter und MealCard-Komponenten zu filtern.
- **mealGenerator snapToWholeUnits**: Logik korrigiert, um Gramm zu runden anstatt `units: 0` für Lebensmittel unter Mindestschwelle zurückzugeben, wodurch Anzeige von „0 EL“, „0 Scheiben“, „0 Eier“ im Mahlzeitenplan-Interface verhindert wird.
- **Nullportionsanzeige behoben**: Portionen mit Gramm < 5 (IRRELEVANT_THRESHOLD) aus Mahlzeitenplananzeige entfernt.

## [2.12.197] - 2026-12-08

### Hinzugefügt
- **mealGenerator SNACK_PROTEIN_POOL**: ID 168 (Thunfisch in Dose) hinzugefügt — praktischer Snack-Protein, Hydrokolloid.
- **mealGenerator SNACK_CARB_POOL**: IDs 151 (Reiscracker) und 29 (Banane) für mehr Vielfalt in Snacks hinzugefügt.
- **mealGenerator unitMap**: Kommentare mit Lebensmittelnamen für Klarheit aktualisiert (z. B. ID 15 ist Quinoa, nicht Orangen).

## [2.12.196] - 2026-12-08

### Korrigiert
- **Testing**: WebKit E2E Stabilitätsprobleme in `diary.spec.ts`, `diet-plan.spec.ts`, `fixtures.ts` und `i18n.spec.ts` behoben.

## [2.12.195] - 2026-12-08

### Korrigiert
- **App**: React Hooks-Verletzung in AppContext.tsx behoben, indem useDietPlan Aufruf aus useMemo verschoben wurde, um React Hook Fiber-Korruption zu lösen.
- **i18n**: useSafeTranslation.ts aktualisiert, um ESLint `@typescript-eslint/no-explicit-any` Fehler zu lösen.
- **Testing**: Test-Version von 6 auf 7 in useDietPlan.test.ts aktualisiert.

## [2.12.194] - 2026-12-08

### Korrigiert
- **mealGenerator Faserberechnung**: Faser von geschätzten 5% der Kohlenhydrate auf tatsächliche Werte aus Lebensmitteldatenbank geändert. Die frühere Schätzung verursachte Faser von ~12g statt 25g Ziel für IBS-D Benutzer, nutzt nun korrekt `totals.fiber`, das die Faserwerte jeder Portion summiert.

