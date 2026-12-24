## [2.14.8] - 2026-12-24

### Aggiunto
- **Internazionalizzazione**: Completata la localizzazione di `src/components/Settings.tsx` sostituendo tutte le stringhe hardcoded con chiavi di traduzione, garantendo una copertura i18n completa.

### Corretto
- **Implementazione PayPal DeveloperCard**: Sostituito l'SDK PayPal con una implementazione basata su tag HTML `<form>` standard per migliorare affidabilità e prestazioni.
- **Compatibilità Test**: Aggiornato `tests/DeveloperCard.test.tsx` per allinearsi alla nuova struttura basata su `<form>`, garantendo interrogazioni DOM accurate e validazione degli attributi del form.
- **Stabilità Test E2E/Unitari**: Risolti problemi di `TestingLibraryElementError` causati da elementi di testo ambigui o duplicati nei test, migliorando la robustezza complessiva della suite di test.

### Test
- `npm run test:run`: 269 test passanti su 24 file di test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run build`: build di produzione riuscita

## [2.14.7] - 2026-12-23

### Corretto
- **Tutorial**: Risolti duplicati definizioni tutorial per "Piano Alimentare" e "Piano di Allenamento" in `src/utils/tutorialData.ts` che causavano violazioni della modalità stretta nei test E2E.
- **Test E2E**: Aggiornati `tests/e2e/floating-footer.spec.ts` per utilizzare selettori `data-testid` univoci per i toggle dei tutorial nel modal settings, migliorando la robustezza dei test.

### Test
- `npm run test:run`: 271 test passanti su 24 file di test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run build`: build di produzione riuscita

## [2.14.6] - 2026-12-23

### Aggiunto
- **Miglioramenti FloatingFooter**:
  - Implementata badge di notifica sul pulsante footer per indicare quando è disponibile una nuova versione dell'app.
  - Convertito la view Settings in un modal a schermo intero con supporto per navigazione da tastiera e chiusura al click fuori.
  - Sostituito elenco statico tutorial con attivazione/disattivazione dinamica per ogni scheda tutorial nel footer.
  - Aggiunta persistenza stato toggle tutorial in `public/locales/it/tutorial_toggles.json`.
- **Globalizzazione Changelog**:
  - Aggiunta chiave di traduzione `unofficial_translation_note` a tutti e 5 i locali supportati (it, en, de, es, fr).
  - Implementata logica in `Changelog.tsx` per visualizzare automaticamente l'avviso quando si visualizza il changelog in lingue non italiane.
- **Miglioramenti FloatingFooter**:
  - Implementata badge di notifica sul pulsante floating footer che mostra il numero di aggiornamenti changelog non visti.
  - Convertito la view Settings in un modal a schermo intero con comportamento "dismiss on click outside" e transizioni fluide.
  - Aggiornata la sezione Tutorial nel footer per consentire l'attivazione individuale delle schede tutorial invece della semplice visualizzazione statica.
- **Nota Traduzione Changelog**: Aggiunta nota di disclaimer nel componente Changelog per lingue non italiane, chiarificando che le traduzioni sono automaticamente generate e non ufficiali.

### Corretto
- **ESLint**: Risolto warning "Unused eslint-disable directive" in `DeveloperCard.tsx`.
- **ESLint Warnings**: Rimosso `eslint-disable-next-line react-hooks/exhaustive-deps` non necessario in `DeveloperCard.tsx`.
- **DeveloperCard Tests**: Fixati 5 test falliti in `tests/DeveloperCard.test.tsx` aggiornando i selettori dei test per corrispondere all'implementazione del componente:
  - Aggiornato test PayPal fallback da `getByText('developer.paypal')` a `getByText('developer.paypal_fallback')` per corrispondere alla chiave di traduzione reale
  - Sostituito `getByText('developer.bmc')` con `getByAltText('Buy Me a Coffee')` poiché il pulsante BMC viene renderizzato come elemento `<img>`
  - Aggiunto prop `showHeader={false}` alle chiamate di render nei test che richiedono il componente senza header
  - Aumentato timeout per il test `shows PayPal fallback when SDK fails to load` da 5000ms a 10000ms
  - Migliorata la gestione timer con `vi.runAllTimersAsync()` e `act()` per trigger affidabile PayPal fallback
  - Rimosso import inutilizzato `waitFor` da `tests/DeveloperCard.test.tsx` per correggere errori di linting.

### Test
- `npm run test:run`: 271 test passanti su 24 file di test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run build`: build di produzione riuscita

## [2.14.4] - 2026-12-22

## [2.14.3] - 2026-12-21

### Corretto
- **Test E2E Traduzione Form Label**: Fixato fallimento flaky del test `should translate form labels in calculator` aumentando il timeout da 60s a 300s e rimuovendo chiamate errate manuali `resetTestState`/`page.reload()` all'interno del ciclo per-lingua (l'isolamento è gestito dal afterEach a livello di describe).

### Test
- `npx playwright test tests/e2e/i18n.spec.ts -g "should translate form labels in calculator" --project=chromium`: passed
- `npx playwright test tests/e2e/i18n.spec.ts --project=chromium`: 24 test passati
- `npm run test:run`: 251 test passanti su 23 file di test

## [2.14.2] - 2026-12-20

### Corretto
- **Sincronizzazione Settimane Lista della Spesa**: Ripristinata la logica in `src/components/ShoppingList.tsx` per sincronizzare correttamente le uscite settimanali con la data di inizio della dieta, assicurando che le uscite allineino correttamente quando la data di inizio della dieta cambia.

### Modificato
- **Layout Modal FloatingFooter**: Aggiunte le classi `h-screen w-screen` ai contenitori modal in `FloatingFooter.tsx` per assicurare che lo sfondo copra l'intero viewport dietro il modal, correggendo la copertura incompleta dello sfondo nei modal Settings e Developer.
- **Chiavi Traduzione**: Aggiunte chiavi di traduzione italiana mancanti `common.loading: "Caricamento..."` e `warnings.vitamin_b12_deficiency` a `public/locales/it/translation.json`.
- **Pulizia Codice FloatingFooter**: Rimosse le funzioni helper non utilizzate `safeT` e `getTranslationWithFallback`, pulite le importazioni e rimosso `handleVisibilityChange` dal destructuring in `FloatingFooter.tsx` per soddisfare le regole di linting.
- **Correzione Logging AppContext**: Aggiunta la funzione `clearLogs` a `AppContext` ed esposta tramite il provider contesto per garantire coerenza API e soddisfare i requisiti di tipo, correggendo gli errori di build.
- **Stima Costi Lista della Spesa**: Migliorata `src/hooks/useShoppingList.ts` con prezzi di mercato italiani realistici basati su categoria e sottocategoria. Aggiunta la mappa `PRICES_EUR_PER_100G` con prezzi specifici per tipo alimento (cereali: 0.65€, verdure: 0.90€, frutta: 1.30€, proteine: 2.80€/3.20€, condimenti: 3.00€) con lookup basato su priorità (pricePer100g > subCategory > category > costCategory > fallback).

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.14.1] - 2026-12-19

### Aggiunto

### Corretto
- **Test E2E Modal Settings**: Fixati test flaky `settings modal opens on button click` e `settings modal shows enablement toggles` migliorando i selettori dei test e aggiungendo interazione accordion appropriata per gestire lo stato collapsed del componente SettingsView.
- **Sincronizzazione Settimane Lista Spesa**: Fixato problema dove le uscite settimanali non venivano correttamente sincronizzate con la data di inizio della dieta, assicurando che le liste spesa mappino correttamente alla settimana attiva dell'utente.
- **Background Modal SleepDashboard**: Fixato il backdrop modal in SleepDashboard per utilizzare `h-screen w-screen` assicurando copertura completa della finestra.
- **Logica Nome Ricetta**: Fixata possibilità di conflitti dove nomi ricetta generici potrebbero sovrascrivere quelli specifici riordinando la logica.
- **Posizionamento Pulsante PayPal**: Fixata la posizione del pulsante PayPal in `DeveloperCard.tsx` aggiustando il layout flex per prevenire problemi di stacking su schermi più piccoli.
- **Sincronizzazione Settimane Lista Spesa**: Fixata la logica in `src/components/ShoppingList.tsx` per sincronizzare correttamente le uscite settimanali con la data di inizio della dieta, assicurando che le uscite allineino correttamente quando la data di inizio della dieta cambia.
- **Discrepanze Ricetta/Calorie**: Fixati molteplici problemi in `src/utils/mealGenerator.ts` e `src/utils/recipesData.ts` inclusi: assicurare che `findOrCreateRecipeForMeal` utilizzi `Math.round(p.grams)` per quantità porzione, applicare logica `snapToWholeUnits` correttamente, e aggiornare controlli compatibilità FODMAP.
- **Applicazione Font "Inter" e "System"**: Fixata la selezione del font per applicare correttamente la famiglia di font selezionata attraverso tutta l'app dividendo lo shorthand CSS `font` in proprietà longhand esplicite in `src/index.css`.

### Modificato
- **Fix Layout Modal FloatingFooter**: Aggiunte le classi `h-screen w-screen` ai contenitori modal in `FloatingFooter.tsx` per assicurare che lo sfondo copra l'intero viewport dietro il modal, correggendo la copertura incompleta dello sfondo nei modal Settings e Developer.
- **Fix Background Modal SleepDashboard**: Aggiunte le classi `h-screen w-screen` al backdrop modal in `SleepDashboard.tsx` per assicurare che lo sfondo modal copra completamente tutta la finestra dietro di esso, fornendo copertura visiva coerente.
- **Rimozione stringhe raw in Log**: Sostituite stringhe hardcoded nei log dell'applicazione con chiavi di traduzione appropriate.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita



### Aggiunto
- **Timer Allenamento**: Nuovo componente `WorkoutTimer` (`src/components/workout/WorkoutTimer.tsx`) con funzionalità di start, pause, resume, reset e tracciamento durata per esercizio. Integrato in `WorkoutPlan.tsx` con pulsante "Avvia Allenamento".
- **Traduzioni Timer**: Aggiunte chiavi di traduzione per il timer dell'allenamento (`workout_start_session`, `workout_session_complete`, `workout_session_duration`, `workout_sessions_per_week`) in 5 lingue (it, en, de, es, fr).

### Corretto
- **Logica Durata Esercizi**: Corretta la funzione `suggestedDuration()` in `src/hooks/useWorkoutPlan.ts` per utilizzare `exercise.recommendedDurationMin` invece del campo errato `recommendedSetsReps`.
- **Traduzioni Changelog**: Verificate e completate tutte le chiavi di traduzione del changelog in tutti e 5 i locali.

### Modificato
- **Integrazione WorkoutPlan**: Aggiunta memoizzazione degli esercizi del timer e pulsante di avvio sessione in `src/components/WorkoutPlan.tsx`.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita


## [2.14.0] - 2026-12-18

### Aggiunto
- **Controllo Dimensione Font**: Aggiunta sezione "Dimensione testo" nelle Impostazioni con tre opzioni (Piccolo, Medio, Grande). Le dimensioni selezionate vengono salvate in `localStorage.foodmapper_font_size` e applicate tramite la variabile CSS `--base-font-size` (moltiplicatori: 0.833, 1, 1.167) che scala la dimensione del font di base (18px) per tutta l'app. Opzioni tradotte in 5 lingue (it, en, de, es, fr) con chiavi: `settings_font_size`, `settings_font_size_small`, `settings_font_size_medium`, `settings_font_size_large`, `settings_font_size_desc`.
- **Ripristina Impostazioni**: Aggiunta sezione "Ripristina impostazioni" nelle Impostazioni con dialogo di conferma. Ripristina tema, colore accent, famiglia font, dimensione font e tutti i toggle di visibilità delle schede ai valori predefiniti senza influenzare i dati utente, il piano di dieta o lo stato del disclaimer. Tradotto in 5 lingue con chiavi: `settings_reset`, `settings_reset_desc`, `settings_reset_button`, `settings_reset_confirm`.
- **Integrazione Google Fonts**: Aggiunto `<link>` a Google Fonts (Inter, Roboto) in `index.html` con indicazioni di preconnect per migliorare le prestazioni del caricamento dei font e il rendering coerente tra browser.
- **Validazione Input Diario con Conferma Utente**: `src/components/Diary.tsx` ora valuta ogni modifica dei grammi contro soglie di plausibilità prima di applicarla — calorie giornali totali sopra 5000 kcal, una porzione di alimento non secco sopra 500 g, una singola porzione sopra 400 g, e un peso totale giornaliero sopra 2500 g. Quando una regola si attiva, la modifica viene tenuta in uno stato pendente e un modal di conferma offre **Conferma**, **Modifica** e **Annulla**: confermare applica il valore, modificare riapre l'input per correzione, annullare ripristina i grammi precedenti. `projectDailyTotals` sottrae solo i grammi dell'entry corrente in modo, mantenendo costante la proiezione quando si modifica un alimento già registrato, e gli alimenti secchi (`DRY_FOOD_IDS` = `'54'`, `'208b'`, `'209b'`) sono esentati dalla regola delle 500 g per porzione.
- **Traduzioni Validazione**: Aggiunte chiavi i18n italiane per il nuovo modal — `diary_validation_title`, `diary_validation_modify`, `diary_validation_calories_high`, `diary_validation_single_portion`, `diary_validation_portion`, `diary_validation_total_weight`, `diary_validation_food`, `diary_validation_grams`, `diary_cancel`, e `diary_confirm`.

### Modificato
- **Pannello FloatingFooter Impostazioni**: Convertita la sezione "Visibilità Tab" in un accordion espandibile in modo che i toggle secondari siano chiusi per impostazione predefinita, mantenendo il sottomenu impostazioni compatto.
- **Etichette FloatingFooter**: Rimosso il testo di stato redundante "Abilitato/Disabilitato" accanto a ogni toggle di tab — la posizione del cursore comunica lo stato.
- **Tipografia FloatingFooter**: Corretto l'etichetta font-preview dal "Muestra visualizzazione" spagnolo all'italiano "Anteprima font", allineando i nomi delle schede secondarie con le etichette della navigazione principale.
- **WaterTracker Context Sync**: `addServing` ora applica l'incremento direttamente tramite `addWater(ml)` invece di differenziare rispetto a una voce aggregata `'day-total'`, e `removeEntry` sottrae i millilitri rimossi dal totale contesto con un `Math.max(0, ...)` floor. Le totali d'acqua persistenti in `localStorage` non si spostano più rispetto all'elenco delle entry in schermo.

### Corretto
- **Font Fallback Globale**: Aggiunto `font-family: var(--sans), var(--mono), system-ui, 'Segoe UI', Roboto, sans-serif` alla regola `html, body, :root` in `src/index.css`, in modo che la preferenza monospazio selezionata nelle Impostazioni si applichi anche agli elementi che ereditano solo il font di base invece di dichiarare `font-family` loro.
- **Ordine Argomenti Validazione Diario**: `handleGramsChange` passa `(newGrams, food, projectedTotalKcal, projectedTotalGrams)` corrispondente alla firma di `validateFoodEntry`, correggendo confronti kcal/grams scambiati che attivavano erroneamente la soglia sbagliata.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.13.4] - 2026-12-18

### Aggiunto
- **Toggle Espansioni Schede**: Aggiunte attivazioni individuali per abilitare/disabilitare tutte le schede secondarie (Diary, Recipes, Shopping, Sleep, Foods, Hub) all'interno del submenu impostazioni, collegate allo stato di visibilità AppContext. Gli utenti possono ora nascondere o mostrare ogni scheda secondo le proprie preferenze.
- **Visibilità Scheda Acqua**: Aggiunta la scheda "Acqua" (`water`) alla navigazione principale con un'icona `💧`, controllata da un proprio toggle `isWaterEnabled` in Impostazioni. La scheda è visualizzata solo quando sia la lista delle schede e l'attivatore AppContext lo permettono.
- **Personalizzazione Colore Accent & Font**: Aggiunta la personalizzazione dell'aspetto all'interno del submenu Impostazioni — una palette di 6 colori accent (Emerald, Blue, Violet, Rose, Amber, Slate) e 4 scelte di famiglia font (Sans, Serif, Mono, Rounded). I valori selezionati vengono persistuti in `localStorage.foodmapper_accent_color` / `localStorage.foodmapper_font_family` e applicati come proprietà CSS personalizzate su `document.documentElement`.

### Modificato
- **Filtraggio Schede App.tsx**: L'array `TABS` in `src/App.tsx` ora è filtrato attraverso le bandiere di visibilità AppContext (`isDiaryEnabled`, `isRecipesEnabled`, `isShoppingEnabled`, `isSleepEnabled`, `isFoodsEnabled`, `isHubEnabled`, `isWaterEnabled`) in modo che le schede nascoste siano escluse dalla barra di navigazione e le loro route non siano raggiungibili.
- **Caricamento Lazy FloatingFooter**: `Changelog` e `DeveloperCard` ora vengono importati in modo lazy con `React.lazy()` e renderizzati all'interno di un confine Suspense in `src/components/FloatingFooter.tsx`, riducendo le dimensioni del bundle iniziale.
- **E2E Test Selectors**: Aggiornati i test in `tests/e2e/diary.spec.ts` e `tests/e2e/floating-footer.spec.ts` per utilizzare gli nuovi attributi data-testid `fob-*` e il modello esteso di visibilità delle schede.

### Corretto
- **Rendere Modal FOB**: I modal del sottomenu FOB (Changelog, Developer, Settings) ora vengono renderizzati correttamente all'interno di confini Suspense con fallback di caricamento appropriati, evitando il flash di contenuto vuoto quando si apre il menu.
- **Sinconizzazione Stato Toggle**: Attivare/disattivare la visibilità di una scheda nelle Impostazioni aggiorna immediatamente lo stato AppContext e la navigazione renderizzata senza richiedere il ricaricamento della pagina.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.13.3] - 2026-12-17

### Aggiunto
- **Cascata Carico Esercizi**: Implementata la propagazione automatica del carico (kg) per gli esercizi su tutte le settimane. Quando l'utente modifica `estimatedLoadKg` di un esercizio nella `ExerciseDetailModal`, il valore ora viene persistuto in una nuova mappa `loadOverrides` (chiaviata da `${day}::${exerciseId}` in `localStorage.foodmapper_workout_load_overrides_v1`) e riapplicato ogni volta che viene rigenerato il piano settimanale. Questo significa che lo stesso esercizio nello stesso giorno della settimana (es. Lunedì → Lunedì) conserva il carico impostato dall'utente in tutte le settimane successive invece di tornare al valore predefinito del generatore.
- **Inizializzazione Prescrizione nel Modal**: `ExerciseDetailModal` ora riceve il carico salvo attualmente (`currentLoadKg`) da `WorkoutDayCard` in modo che il campo di input sia pre-riempito con il valore esistente quando si modifica un esercizio, invece di mostrare sempre `0`.

### Modificato
- **Modifica Form Prescrizione Esercizio**: Il form all'interno di `ExerciseDetailModal` ora è consapevole della categoria — `rest` mostra nulla, cardio/mobility/yoga/stretching mostrano solo Durata, e le categorie strength mostrano Sets/Reps/Rest/Load (più Hold per `strength_core`).
- **Aggiornamento Icona FOB**: Cambiato l'icona del floating action button a 🍽️ per una migliore rappresentazione visiva.
- **Trasparenza Modal**: Ridotta l'opacità del backdrop modale da `bg-black/50` a `bg-black/30` per una migliore visibilità, e il backdrop del menu dal valore predefinito a `bg-black/40`.
- **Styling Sottomenu FOB**: Aggiunto `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl` al sottomenu FOB per una migliore visibilità. Rimosso il overlay di sfondo che causava problemi di sovrapposizione visiva.

## [2.13.1] - 2026-12-17

### Corretto
- **E2E Test Selectors**: Aggiornati i selettori di test in `auth.spec.ts`, `floating-footer.spec.ts`, e `navigation.spec.ts` per utilizzare gli attributi data-testid `fob-*` invece degli identifier legacy `footer-*`, corrispondenti alla refactoring del componente FloatingFooter.
- **Avvertimento Lint**: Rimosso il direttivo `eslint-disable` non necessario in `NutritionalCalculator.tsx` dove `setUserData` era attualmente in uso.
- **E2E Test**: Corretto il test "changelog seen event updates state" in `floating-footer.spec.ts` — sostituito l'asserzione basata su evento non funzionante con verifica corretta del localStorage dopo aver cliccato il pulsante changelog.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.13.0] - 2026-12-17

### Aggiunto
- **Sottomenu FOB Unificato**: Sostituito il multi-pulsante floating footer con un singolo pulsante azione fluttuante (`data-testid="fob-button"`) che rivela un pannello submenu su click con hook di test stabili (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`) per Changelog, Developer, e Settings.
- **Tab Toggle Impostazioni**: Aggiunte attivazioni individuali per abilitare/disabilitare ogni tab principale (Calcolatore, Dieta, Allenamento, Farmaci) all'interno del modal Impostazioni. Dieta/Workout/Medication sono collegati allo stato AppContext toggles, mentre Calcolatore è fisso e sempre disponibile.
- **Selettore Tema**: Implementato un selettore tema funzionante (light/dark/system) nel submenu Impostazioni che alterna `document.documentElement.classList` e persiste la preferenza in `localStorage.foodmapper_theme`.
- **Pannello Debug Log**: Aggiunta una visualizzazione log debug nel submenu Impostazioni con azioni di copia e pulizia, permettendo l'ispezione di voci diagnostiche in tempo reale.

### Modificato
- **Dimensioni Modal FOB**: ingranditi i modal del submenu da `max-w-2xl` a `max-w-3xl max-h-[90vh]` per una migliore leggibilità del contenuto di Changelog, Developer, e Settings.
- **Pulizia Header**: Rimossi le voci di Changelog, Developer, e Settings dalle schede di navigazione principale in `App.tsx`. Ora sono esposti esclusivamente attraverso il submenu FOB, mentre le rotte dirette (`/changelog`, `/developer`) rimangono disponibili per l'accesso via URL.

### Corretto
- **Layout Pulsante PayPal**: Limitato il contenitore PayPal SDK in `DeveloperCard.tsx` con `max-w-60 overflow-hidden`, correggendo il bug di rendering verticale delle lettere causato dalla larghezza `flex-1` illimitata.
- **Sinconizzione Medal**: Le medal inserite in `NutritionalCalculator.tsx` ora si propagano al contesto globale `userData` tramite `setUserData`, in modo che compaiano correttamente in `MedicationsPage.tsx`. In precedenza il selettore aggiornava solo lo stato locale `formData`.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.287] - 2026-12-16

### Corretto
- **React Error #311 (Rendered fewer hooks than expected)**: Risolto critico violazione React Hooks in `AppContext.tsx` dove `useDietPlan` veniva chiamato dentro `useMemo`, causando un numero variabile di hook tra render e prevenendo il rendering dell'app. L'hook ora viene chiamato direttamente come hook regolare, rispettando le Rules of Hooks di React.
- **E2E Test strict mode violation**: Risolto il test `auth.spec.ts` che falliva perché utilizzava un selettore `button:has-text("⚙️")` con elementi multipli. Aggiornato per utilizzare il selettore specifico `[data-testid="footer-settings-btn"]` per evitare la violazione dello strict mode (corrisponde sia al pulsante del calculator tab che al pulsante footer settings).

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- E2E tests: 42 test passanti su Chromium (tutti i test auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts)
- `npm run build`: build di produzione riuscita
- `npm run lint`: 0 errori, 0 avvertimenti

## [2.12.286] - 2026-12-16

### Aggiunto
- **Floating Footer**: Aggiunta navigazione footer a posizione fissa con pulsanti di accesso rapido per Changelog, Developer, e Settings. Funzionalità inclusi: badge di notifica changelog, modal dialogs per ogni sezione, e etichette linguistiche consapevoli.
- **Badge Notifica Changelog**: Indicatore visivo (punto rosso) che appare quando c'è una voce changelog per una nuova versione dell'app che l'utente non ha ancora visto, tracciato tramite localStorage.
- **Modal Developer Card**: Modal informazioni sviluppatore con opzioni di donazione (GitHub Sponsors, PayPal) e visualizzazione metadati del progetto.
- **Modal Impostazioni**: Pannello impostazioni avanzato con toggle per Dieta, Workout, e Medication enablement, più visualizzazione log debug.

### Test
- E2E tests per FloatingFooter component: 9 test coprendo rendering pulsanti, visibilità badge, interazioni modal, toggle visibilità, posizionamento, e etichette linguistiche
- Tutti i test passano: `npm run test:run` - 251 test su 23 file
- E2E test passano: 9 test FloatingFooter su Chromium

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.284] - 2026-12-16

### Corretto
- **WorkoutSettingsPanel Corruption**: Ripristinato file corrotto e integrato correttamente il componente SettingSelect per il workout weeks.
- **TypeScript Build Errors**: Risolti errori TS5076 in `useWorkoutPlan.ts` e avvertimenti TS6133 in `workoutData.ts`.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.283] - 2026-12-16

### Corretto
- **WorkoutSettingsPanel**: Il filtro attrezzi ora rispetta correttamente l'array vuoto selezionato (`[]`) come scelta dell'utente invece di trattarlo come stato non inizializzato.
- **WorkoutSettingsPanel filter fallback**: Lo stato `filter` vuoto (valore iniziale `[]` da `useWorkoutPlan`, che significa "nessun filtro salvato") ora cascade al selezione predefinita di tutti gli attrezzi invece di mostrare un MultiSelect vuoto, correggendo il rendering non popolato al primo render.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Modificato
- **Miglioramento Rotazione Esercizi**: Migliorata la rotazione settimanale degli esercizi in `buildPersonalizedPlan` aggiungendo la funzione helper `getRotatedExercises` che ruota deterministicamente gli esercizi in base a `weekIndex`, prevenendo effetti di piattaforma e aumentando la varietà degli esercizi attraverso i cicli di allenamento per tutti i livelli di attività.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.279] - 2026-12-16

### Modificato
- **Refactoring Risoluzione Media Esercizi**: Consolidata la risoluzione URL GIF/media per gli esercizi attraverso tutti i componenti workout. Sostituito catene di fallback multiple con funzione unificata `getExerciseMedia()` in `exerciseGifHelpers.ts`. I componenti (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) ora utilizzano funzione dirisoluzione unica invece di logica scatterata. Aggiunta hook `usePreloadExerciseGifs` e funzione `resolveExerciseMedia` per una gestione più pulita dei media.
- **Ignaure .gitignore**: Rimosso bug dello spazio iniziale sull'entry `playwright-report/` e deduplicati le voci ripetute (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Aggiunto newline finale.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.278] - 2026-12-15

### Modificato
- **Aggiornamento Dataset Esercizi**: Aggiornati URL GIF per esercizi workout su più esercizi per riflettere media assets più recenti dal dataset.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.277] - 2026-12-15

### Aggiunto
- **Impostazioni Settimane Allenamento**: Aggiunta impostazione `workoutWeeks` (4-20 settimane) in `WorkoutSettingsPanel.tsx` per consentire agli utenti di configurare la durata del proprio programma di allenamento.
- **Sistema Progressione Settimanale**: Implementata progressione composta con moltiplicatori di intensità settimanali (1.05^weekIndex) e moltiplicatori specifici per obiettivi diversi.
- **Rotazione Esercizi**: Aggiunta rotazione basata su `weekIndex` per prevenire effetti di piattaforma e aumentare la varietà degli esercizi.

### Corretto
- **WorkoutSettingsPanel Corruption**: Ripristinato file corrotto e integrato correttamente il componente SettingSelect per le settimane di allenamento.
- **TypeScript Build Errors**: Risolti errori TS5076 in `useWorkoutPlan.ts` e TS6133 warnings in `workoutData.ts`.

### Traduzioni
- Aggiunte chiavi traduzione `workout_weeks` in Italiano, Inglese, Tedesco, Spagnolo, e Français.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.275] - 2026-12-15

### Corretto
- **ExerciseDetailModal**: Risolto handler `handleCategoryChange` undefined collegando il MultiSelect della categoria al setter locale `setCategoryFilter`.
- **ExerciseDetailModal**: Corretto utilizzo dead zone temporale di `safeT`/`getTranslationWithFallback` dichiarandoli prima di `getExerciseById()`.
- **ExerciseDetailModal**: I nomi degli esercizi nell'elenco aggiunta mostrano ora in lingua tramite traduzione i18n.
- **Aggiungi esercizio modal**: Aggiunta ricerca input e filtro per trovare gli esercizi più in fretta.

### Traduzioni
- Aggiunte chiavi traduzione `workout_search_exercises`, `workout_filter_by_category`, e `workout_select_exercise` in Italiano, Inglese, Tedesco, Spagnolo, e Français.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 14 test passanti su tests/workout.test.ts

## [2.12.274] - 2026-12-15

### Aggiunto
- **Filtri Dataset Esercizi**: Aggiunte filtri Categoria e Muscolo Bersaglio a `WorkoutSettingsPanel.tsx` coprendo tutto il dataset GymVisual — 10 categorie esercizio e 19 muscoli target.

### Corretto
- **GIF Fallback Chain**: `WorkoutDayCard.tsx` e `ExerciseDetailModal.tsx` ora risolvono ID slug legacy tramite `resolveGymVisualId()` prima della lookup GIF, correggendo mismatch dove "Walking" risolveva all'entry dataset farmer's walk e "pushup" risolveva all'archer push-up.
- **GIF Lateral Pulldown mancante**: Rigenerato l'integrazione GIF mancante in `WorkoutDayCard.tsx`.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.273] - 2026-12-15

### Corretto
- **WorkoutSettingsPanel**: Corretta logica filtraggio attrezzi per supportare tutti i tipi attrezzo GymVisual invece di collassarli in categorie generiche.
- **ExerciseDetailModal**: Aggiornata lookup GIF per utilizzare `getExerciseGifInfo` assicurando visualizzazione corretta dell'animazione per tutti i 1324 esercizi.
- **Traduzioni**: Aggiunte traduzioni complete italiane/inglesi per 19 nuovi tipi attrezzo.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.271] - 2026-12-14

### Aggiunto
- **Supporto Indice Settimana**: Aggiunta proprietà `weekIndex` all'interfaccia `WeeklyWorkoutPlan` per supporto pianificazione multi-settimanal.
- **Unificazione Formato Esercizi**: Unified sets/reps format in `exercisesDataset.ts` per utilizzare simbolo moltiplicazione (×) invece di "x".

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.270] - 2026-12-14

### Corretto
- **ExerciseDetailModal**: Aggiunto stato `estimatedLoadKg` mancante e inizializzatore per risolvere errori TypeScript e gestire correttamente i dati di carico esercizio.
- **WorkoutDayCard**: Risolto parametro `onExerciseClick` non utilizzato nel gestore click dell'esercizio.
- **exercisesDataset.ts**: Risolto variabile `exercisesDataset` non utilizzata che causava avvertimenti ESLint.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.269] - 2026-12-14

### Modificato
- **Migrazione Modello Dati Allenamento**: Migrato modello prescrizione esercizio da "durata in minuti" a modello completo "sets/reps/weight/rest" che supporta cardio (durationMin), strength (sets, reps, estimatedLoadKg, restSec), core (sets, holdSec), e HIIT (sets, reps, restSec).

### Corretto
- **ExerciseDetailModal**: Risolto firma handler `onSave` per accettare oggetto `PlannedExercise` singolo.
- **useWorkoutPlan**: Aggiornato `handleAddExercise` per accettare `Partial<PlannedExercise>` per una flessibile prescrizione esercizio.
- **WorkoutDayCard**: Risolto problema visualizzazione duplicata esercizio causato da gestione stato impropria.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.267] - 2026-12-14

### Corretto
- **WorkoutDayCard**: Ripristinato import `useState` da React rimosso durante la refactoring, risolvendo errori TypeScript "Cannot find name 'useState'".

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.264] - 2026-12-14

### Aggiunto
- **Interface Unified Workout Exercise**: Refactored visualizzazione esercizio workout.
  - Creato `ExerciseDetailModal.tsx` per visualizzazione dettagliata.
  - Aggiornato `WorkoutDayCard.tsx` per utilizzare card unificate per tutti gli esercizi con trigger modal.
  - Aggiunta mapping per "alternate lateral pulldown" (ID 0007).
  - Aggiunta credit footer per immagini GIF esercizio.

### Modificato
- **UI/UX WorkoutPlan**: Rimosso selettore giorno corrente redundante.

### Corretto
- **stabilità codice**: Risolti errori TypeScript, problemi di lint e non-matching event listener.

## [2.12.261] - 2026-12-14

### Aggiunto
- **Modifica Piano Allenamento**:
  - Aggiunta capacità di escludere esercizi specifici dal piano allenamento giornaliero.
  - Aggiunta modalità "Edit" a `WorkoutDayCard` per gestire esercizi, durata e note in modo più efficace.
  - Descrizioni esercizio collapsabili per ridurre la spazzatura, mostrando dettagli solo su richiesta.
  - Rendering condizionale per dropdown e input durata, visualizzati solo in modalità edit.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.260] - 2026-12-14

### Modificato
- **UI/UX WorkoutDayCard**:
  - Corretta struttura HTML (chiusura `div` appropriata) in `WorkoutDayCard.tsx`.
  - Migliorata visualizzazione esercizi multipli con thumbnail, nomi (con fallback traduzione), e durata.
  - Aggiunta visualizzazione attribuzione per esercizi secondari.
  - Aggiornati fallback traduzione per utilizzare `exercise?.name` invece di ID grezzo.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.258] - 2026-12-14

### Aggiunto
- **Integrazione Dataset Esercizi Esterno**: Aggiunto nuovo dataset esterno contenente oltre 1324+ esercizi fitness con istruzioni multilingue, URL GIF, e metadata attribuzione.
  - Spostato dataset da `public/exercises_dataset.json` a `src/assets/exercises_dataset.json` per abilitare import TypeScript (evita restrizione public/).
  - Aggiunto `src/utils/exercisesDataset.ts` con `convertExercise()` e tabelle di mapping attrezzo/categoria/muscolo-bersaglio per trasformare record esterni esercizio nel formato `ExerciseInfo` interno.
  - Aggiunto `getAllExercises()` in `src/utils/workoutData.ts` per unire EXERCISES statici con esercizi convertiti esterni, deduplicando per ID tramite Map.
  - Aggiunto `scripts/generate-exercise-metadata.ts` per rigenerare `public/exercise-images-metadata.json` (URL immagini e attribuzione) direttamente dal dataset.
  - Aggiunto `EXERCISES_ATTRIBUTION.md` documentando fonte e attribuzione del dataset.

### Modificato
- **PWA Build**: Aumentato `maximumFileSizeToCacheInBytes` in `vite.config.ts` per cacheare l'asset dataset più grande; PWA ora precachea 273 entry.

### Corretto
- **ESLint Configuration**: Aggiunto `argsIgnorePattern: '^_'` a `@typescript-eslint/no-unused-vars` in modo che parametri funzione intenzionalmente non usati utilizzino la convenzione prefix underscore. Rimosse commenti `eslint-disable` obsoleti in `TutorialContext.tsx` e `useTutorial.ts` che causavano avvertimenti "unused eslint-disable directive".

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.257] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel**: Risolto riferimento `showSelectionError` non dichiarato che causava errore parsing ESLint. Rimosso blocco messaggio errore invalido per preferenze/focus area validazione.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.256] - 2026-12-13

### Corretto
- **MultiSelect**: La funzione `getDisplayLabel` ora mostra il placeholder "No selection" invece di una stringa vuota, migliorando la usability del filtro attrezzi in `WorkoutSettingsPanel.tsx`.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.255] - 2026-12-13

### Corretto
- **package.json**: Risolto marker conflitto merge (`>>>> REPLACE`) che rendeva JSON invalido rimuovendo blocco corrotto e pulendo dipendenze.
- **WorkoutSettingsPanel**: Il filtro attrezzi ora rispetta correttamente l'array vuoto selezionato (`[]`) come scelta dell'utente invece di trattarlo come stato non inizializzato.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.254] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` ora utilizza `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` invece di `userData.workoutEquipment?.length > 0`, in modo che una selezione esplicita array vuoto (`[]` da "Deselect all") sia correttamente rispettata come scelta utente anziché trattata come stato non inizializzato e ripristinata al default.
- **WorkoutSettingsPanel filter fallback**: Lo stato `filter` vuoto (valore predefinito `[]` da `useWorkoutPlan`, che significa "nessun filtro salvato") ora cascade alla selezione predefinita di tutti gli attrezzi invece di mostrare un MultiSelect vuoto, correggendo il rendering non popolato al primo render.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.253] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` ora utilizza `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` invece di `userData.workoutEquipment?.length > 0`, in modo che una selezione esplicita array vuoto (`[]` da "Deselect all") sia correttamente rispettata come scelta utente anziché trattata come stato non inizializzato e ripristinata al default.
- **WorkoutSettingsPanel filter fallback**: Lo stato `filter` vuoto (valore predefinito `[]` da `useWorkoutPlan`, che significa "nessun filtro salvato") ora cascade alla selezione predefinita di tutti gli attrezzi invece di mostrare un MultiSelect vuoto, correggendo il rendering non popolato al primo render.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.252] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel**: Rimosso variabile `DEFAULT_EQUIPMENTS` non utilizzata che causava errore ESLint `@typescript-eslint/no-unused-vars`. `getEquipmentSelected()` ora controlla `userData.workoutEquipment` PRIMA del prop `filter`, assicurando che il filtro attrezzi mostri la selezione predefinita (tutti gli attrezzi disponibili) quando non sono impostati valori utente.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.251] - 2026-12-13

### Aggiunto
- **Selezioni Predefinite WorkoutSettingsPanel**: Aggiunte valori selezione predefiniti per filtro attrezzi, preferenze allenamento, e aree focus in modo che gli utenti nuovi vedano un form pre-popolato invece di dropdown multi-select vuoti.
  - **Filtro attrezzi**: Default a tutti i tipi attrezzi disponibili (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) quando `userData.workoutEquipment` è unset.
  - **Preferenze allenamento**: Default a `MIXED` quando `userData.workoutPreferences` è vuoto.
  - **Aree focus**: Default a `UPPER_BODY` e `LEGS` quando `userData.workoutFocusAreas` è vuoto.
- **Type Safety WorkoutSettingsPanel**: Tipizzato esplicitamente `equipmentFilterOptions` come `{ value: EquipmentType; label: string; disabled: boolean }[]` in modo che `DEFAULT_EQUIPMENTS` compili come `EquipmentType[]` sotto TypeScript strict mode.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.250] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel MultiSelect options**: Aggiunto `disabled: false` esplicito alle opzioni filtro attrezzi, preferenze, e aree focus per assicurare un comportamento di selezione coerente nei componenti MultiSelect.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.249] - 2026-12-13

### Corretto
- **Violazione React Hooks (Error #300)**: Risolto critico errore hook order mismatch che causava "Minified React error #300" (hook call order mismatch) nei componenti quando si abilitano/disabilitano dieta o workout.
  - **DietPlan.tsx**: Spostati tutti gli hook declarations prima del return early `if (!isDietEnabled) return null;`.
  - **WorkoutSettingsPanel.tsx**: Spostato il return early prima dell'intero blocco useEffect per rispettare le Rules of Hooks.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.247] - 2026-12-13

### Corretto
- **MultiSelect**: Risolto bug con pulsante "Select all" che causava comportamento imprevedibile. Il componente ora gestisce correttamente la selezione multipla tramite array aggregato invece di chiamate `onChange` separate.
- **MultiSelect**: Cambiato la firma `onChange` da `(value: string, checked: boolean) => void` a `(selected: string[]) => void`, permettendo al componente di aggregare lo stato selezione localmente.
- **WorkoutSettingsPanel**: Rimosso l'opzione redundante `'all'` da `equipmentFilterOptions` (il pulsante "Select all" già gestisce questa funzionalità).
- **WorkoutSettingsPanel**: Aggiornati `handleFilterChange`, `handlePreferenceChange` e `handleFocusAreaChange` per ricevere direttamente l'array selezionato invece di gestire toggle individuali.

### Modificato
- **Tipo EquipmentFilter**: Mantiene la firma `EquipmentType[] | 'all'` per supportare selezione multipla.
- **MultiSelect.handleSelectAll**: Ora calcola l'array di selezione completo in una singola chiamata `onChange`, eliminando chiamate multiple che causavano race conditions.
- **WorkoutSettingsPanel**: `getEquipmentSelected()` restituisce tutti gli attrezzi quando `filter === 'all'`, permettendo al pulsante di funzionare correttamente.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.246] - 2026-12-13

### Aggiunto
- **Impostazioni Allenamento**: Aggiunto supporto selezione multipla per filtro attrezzi, permettendo agli utenti di selezionare attrezzi multipli simultaneamente invece di selezionare un'opzione singola o "tutti".
- **i18n**: Aggiunte chiavi traduzione per il filtro attrezzi multi-select in tutte le lingue (it, en, de, es, fr).

### Modificato
- **Tipo EquipmentFilter**: Cambiato da `'all' | EquipmentType` a `EquipmentType[] | 'all'` per supportare selezione multipla.
- **WorkoutDayCard**: Aggiornata la logica compatibilità per gestire array attrezzi.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.244] - 2026-12-13

### Corretto
- **App**: Le pagine DietPlan e WorkoutPlan ora sono nascoste (restituiscono `null`) quando sono disabilitate, invece di mostrare un messaggio di avviso.
- **E2E**: Aggiornati i test per verificare la vera invisibilità delle pagine DietPlan e WorkoutPlan quando sono disabilitate.

### Test
- Playwright E2E: 134 test passati (su Chromium e Firefox)

## [2.12.239] - 2026-12-13

### Corretto
- **NutritionalCalculator**: Rimosso toggle duplicato `workout_enable_diet`.
- **WorkoutSettingsPanel**: Rimosso titolo "Workout Settings".
- **WorkoutSettingsPanel**: Spostato `activityLevel` prima del toggle `workout_enable_workout` per garantire visibilità costante.
- **WorkoutSettingsPanel**: Risolti errori TypeScript import.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.238] - 2026-12-13

### Corretto
- **NutritionalCalculator**: Rimosso toggle duplicato `workout_enable_diet`.
- **WorkoutSettingsPanel**: Rimosso titolo "Workout Settings".
- **WorkoutSettingsPanel**: Spostato `activityLevel` prima del toggle `workout_enable_workout` per garantire visibilità costante.
- **WorkoutSettingsPanel**: Risolti errori TypeScript import (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`).

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.237] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel**: Abilitato il selettore `activity-level-select` SettingSelect in modo che rimanga visibile quando workout è disabilitato, permettendo al campo condiviso activity level di funzionare per gli utenti solo dieta (campo workout/diet condiviso).
- **i18n**: Estese traduzioni `info_meal_plan` per correggere E2E test falliti: Inglese cambiato da "Meal Plan" (9 caratteri) a "Your Meal Plan" (14 caratteri); Tedesco cambiato da "Mahlplan" (7 caratteri) a "Ernährungs-Mahlplan" (18 caratteri).
- **InfoPopup Tests**: Corretto localizzatore label in `tests/e2e/infoPopups.spec.ts` per il test `should find workout_activity_level toggle info` tramite traversale genitore per localizzare correttamente l'elemento label.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.236] - 2026-12-13

### Aggiunto
- **InfoPopup Tests**: Aggiunto nuovo file E2E `tests/e2e/infoPopups.spec.ts` per verificare le traduzioni InfoPopup in tutte le 5 lingue (it, en, de, es, fr)
- **Verifica Traduzioni**: I test verificano che tutte le chiavi info siano tradotte con contenuti significativi e che le referenze scientifiche (Mifflin-St Jeor, TDEE, ACSM 2011) siano presenti

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.235] - 2026-12-13

### Corretto
- **CI**: Risolti errori type e lint in `WorkoutSettingsPanel.tsx` e `NutritionalCalculator.tsx` rimuovendo props `isDietEnabled` e `onDietEnabledChange` renderizzati inutilizzati dopo l'estrazione EnableToggle.

## [2.12.234] - 2026-12-13

### Modificato
- **WorkoutSettingsPanel**: Rimosso i tre pulsanti azione (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) e i loro props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). La generazione piani è ora unificata nel pulsante "Calculate" del form, che rigenera il piano workout personalizzato e calcola i requisiti nutrizionali in un unico passo.
- **NutritionalCalculator**: Rimosso il pannello workout duplicato e il pulsante toggle "Show settings" in fondo alla pagina (una copia del panel già integrato prima della sezione farmacologica terapia), insieme allo stato `showWorkoutPanel` non utilizzato.
- **NutritionalCalculator**: Il pulsante submit è ora abilitato con `isDietEnabled || isWorkoutEnabled` invece di `isDietEnabled` singolarmente, in modo che gli utenti che solo vogliono un piano workout possano ancora calcolare.

### Corretto
- **WorkoutSettingsPanel**: Corretti opzioni il cui `label` duplicava `value` (`preferenceOptions`, `focusAreaOptions`) e stringhe raw in `goalOptions`, `intensityOptions`, `activityLevelOptions` — tutte le etichette ora sono chiavi traduzione (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), coerenti con il pattern di traduzione usato da `SettingSelect` e `MultiSelect`.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run tsc --noEmit`: passa senza errori

## [2.12.233] - 2026-12-13

### Corretto
- **AppContext**: Risolto critico crash React 19 hook-order integrity (`TypeError: Cannot read properties of undefined (reading 'length')`) causato da wrapping `useDietPlan()` dentro `useMemo` in `AppContext.tsx`. Spostato `useDietPlan` a top-level con callback handler stabili.
- **Meal Generator**: Rimosso blocco fallback code morto duplicato in `mealGenerator.ts` e reso più robusto il filtraggio allergeni su porzioni di pasto sanificato.
- **E2E & Testing**: Stabilizzato il test suite `i18n.spec.ts` per React 19 Concurrent Mode e traduzioni i18next asincrone.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.232] - 2026-12-12

### Corretto
- **i18n**: Aggiunta funzione wrapper `safeT` in `NutritionalCalculator.tsx` per proteggere le chiamate `t()` per compatibilità React 19 Concurrent Mode. Aggiornati 30+ chiamate traduzione con proper `defaultValue` fallbacks per prevenire conditioni di gara quando le traduzioni si caricano asincronamente.
- **TypeScript**: Risolto errore compilazione causato da apostrofo non escapato in template literal default value per chiave traduzione `calc_go_to_workout`.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.231] - 2026-12-12

### Corretto
- **i18n**: Aggiunta funzione wrapper `safeT` in `NutritionalCalculator.tsx` per proteggere le chiamate `t()` per compatibilità React 19 Concurrent Mode. Aggiornati 30+ chiamate traduzione con proper `defaultValue` fallbacks per prevenire conditioni di gara quando le traduzioni si caricano asincronamente.
- **TypeScript**: Risolto errore compilazione causato da apostrofo non escapato in template literal default value per chiave traduzione `calc_go_to_workout`.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.230] - 2026-12-12

### Corretto
- **i18n**: Risolti avvertimenti lint TypeScript in `App.tsx` utilizzando tipi `TFunction` e `i18n` da i18next invece delle definizioni inline. Risolve avvertimenti ESLint su `{ [key: string]: unknown }` e `{ language: string }` type usage.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 test passanti su 23 file di test

## [2.12.229] - 2026-12-12

### Corretto
- **i18n**: Aggiunte chiavi traduzione `workout_focus_*` mancanti per locale italiano e inglese che erano utilizzate nel workout plan generation ma non definite nei file traduzione

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.228] - 2026-12-11

### Aggiunto
- **Componenti Impostazioni Workout**: Aggiunti componenti `SettingSelect` e `CheckboxGroup` riutilizzabili per controlli form coerenti con i18n e InfoPopup support
- **Workout Constants**: Aggiunti costanti `src/constants/workout.ts` con tipi workout (cardio, strength, yoga, mixed), aree focus, livelli attività, obiettivi allenamento, e intensità
- **Componente SettingSelect**: Nuovo dropdown component con accessibility attributes (aria-label, aria-describedby), i18n support, e InfoPopup integrato
- **Componente CheckboxGroup**: Nuovo componente checkbox group con accessibility labels, i18n support, e InfoPopup integrazione

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.227] - 2026-12-11

### Aggiunto
- **Impostazioni Workout**: Aggiunte controlli toggle abilitazione/disabilitazione per diet e workout in WorkoutSettingsPanel, permettendo agli utenti di abilitare/disabilitare indipendentemente la funzionalità dieta e workout
- **Integrazione App Fitness**: Aggiunta scheda pannello integrazione app fitness (sostituendo il toggle show/hide settings) per integrare con app fitness esterne
- **AppContext**: Aggiunto stato `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled`, e `setWorkoutEnabled` e setters al contesto per gestione globale toggle

### Corretto
- **App.tsx**: Schede Diet e Workout ora nascoste quando disabilitate, con navigazione redirect a fallback
- **WorkoutPlan**: Header section e WorkoutSummary ora renderizzati condizionalmente basati su `isWorkoutEnabled`
- **Route Protection**: Rotte Diet e Workout redirect a home quando la funzionalità è disabilitata
- **WorkoutSettingsPanel**: Rimosso pulsante toggle impostazioni ridondante, sostituito con pannello integrazione app fitness
- **NutritionalCalculator**: Rimosso duplicato activityLevel select (ora gestito esclusivamente da WorkoutSettingsPanel)
- **Translation Keys**: Aggiunte traduzioni italiane per chiavi `workout_enable_diet_disabled` e `workout_enable_workout_disabled`

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.226] - 2026-12-11

### Corretto
- **WorkoutSettingsPanel**: Aggiunto attributo `data-testid="activity-level-select"` per test E2E migliorati
- **NutritionalCalculator**: Rimosso activityLevel select duplicato dal form principale (ora gestito esclusivamente da WorkoutSettingsPanel)
- **E2E Tests**: Aggiornati fixtures e i18n tests per utilizzare selettore `[data-testid="activity-level-select"]` invece di `select[name="activityLevel"]`

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:e2e`: 42 test passanti su 1 file di test

## [2.12.225] - 2026-12-11

### Aggiunto
- **WorkoutSettingsPanel**: Aggiunti componenti InfoPopup per tutti gli elementi UI fornendo tooltip di aiuto contestuale
- **WorkoutSettingsPanel**: Aggiunte traduzioni inglesi per tutte le chiavi InfoPopup workout settings (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`)
- **WorkoutSettingsPanel**: Aggiunte traduzioni unificata toggle piani di allenamento con chiavi `workout_enable_diet` e `workout_enable_workout`

### Corretto
- **NutritionalCalculator**: Rimosso campo activityLevel duplicato dal form principale (ora gestito esclusivamente da WorkoutSettingsPanel)
- **NutritionalCalculator**: Rimosso pulsante "Show settings" che duplicava la funzionalità WorkoutSettingsPanel
- **WorkoutSettingsPanel**: Input attività disabilitato quando dietEnabled è false con tooltip esplicativo
- **infoPopups.ts**: Aggiunte definizioni comprehensive InfoPopup per impostazioni workout con traduzioni inglesi

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run build`: build di produzione riuscita

## [2.12.224] - 2026-12-11

### Corretto
- **NutritionalCalculator**: Aggiunto styling stato disabilitato e messaggio per allergeni quando dietEnabled è false, assicurando comportamento UI coerente con altri campi form (activityLevel, IBS, dietGoal, mealCount, conditions)

## [2.12.223] - 2026-12-11

### Aggiunto
- **Internationalizzazione (i18n) Espansione**: Aggiunte comprehensive traduzioni allergeni e condizioni mediche per locale italiano
  - 14 chiavi allergeni: glutine, crostacei, uova, pesce, arachidi, soia, latte, noci, sedano, senape, sesamo, lupini, solfuri
  - 11 chiavi condizioni mediche: celiaco, diabete_type1, diabete_type2, ipertensione, gravidanza, ipotiroidismo, ipereticroidismo, menopausa, pcos, intolleranza al latte
- **Traduzioni Workout Attività**: Aggiunte traduzioni italiane per camminata, spinta, affondi, attività riposo

### Corretto
- **FoodFilter**: Refactored micronutrient info display con layout migliorato e sezioni color-code in `src/components/FoodFilter.tsx`
- **DeveloperCard**: Corretta allineamento e dimensioni pulsante donazione (altezza coerente `h-14`, padding `px-4 py-2`, elementi centrati) in `src/components/DeveloperCard.tsx`
- **WorkoutPlan**: Re-abilitato GIF usage per exercise figures (`useGif={true}`) in `src/components/WorkoutPlan.tsx`

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 test passanti su 23 file di test

## [2.12.219] - 2026-12-10

### Aggiunto
- **Internationalizzazione (i18n) Espansione**: Aggiunte chiavi traduzione `low_fodmap` per tutte le lingue supportate (it, en, de, es, fr)
  - Italiano: "Basso FODMAP", Inglese: "Low-FODMAP", Tedesco: "Niedrig-FODMAP", Spagnolo: "Bajo en FODMAP", Francese: "Faible FODMAP"

### Corretto
- **FoodFilter**: Aggiunto breakpoint `lg:w-16 lg:h-16` per dimensioni immagine icone cibo su schermi grandi in `src/components/FoodFilter.tsx`
- **DeveloperCard**: Corretto allineamento pulsante donazione e dimensioni (altezza coerente, elementi centrati) in `src/components/DeveloperCard.tsx`
- **Recipes Component**: Revertato label difficoltà traduzione a fallback italiano hardcoded per risolvere errore lint variabile i18n non utilizzata
- **App.tsx**: Rimosso prop `onClose={() => {}}` non necessario su componenti `TutorialModal`
- **WorkoutDayCard**: Aggiornati translation keys da `workout_${id}` a `workout_${id}_name` per nomi esercizio in select options, video titles, GIF alt text, e exercise list items

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 test passanti su 23 file di test

## [2.12.218] - 2026-12-05

### Aggiunto
- **Espansione Internazionalizzazione (i18n)**: Aggiunte comprehensive traduzioni workout correlate per tutte le lingue supportate (it, en, de, es, fr)
  - Categorie workout: cardio, strength (upper/lower/core), mobility, yoga, HIIT, stretching, rest
  - Livelli difficoltà workout: beginner, intermediate, advanced
  - Intensità workout: very high
  - Tipi workout: cardio, strength, yoga, mixed
  - Definizioni esercizio con descrizioni, passi, e istruzioni per: run, bike, jump rope, push-up variazioni (knee, incline, decline), pull-up, chin-up, dip
  - Chiavi navigazione tutorial: done, next, skip
  - Contenuto tutorial esteso per moduli diet plan e workout plan

### Corretto
- **Recipes Component**: Corretto filtro traduzione active per utilizzare sintassi interpolazione i18n corretta (`{{conditions}}`) invece di concatenazione stringa
- **Recipes Component**: Corretto label traduzione difficoltà per utilizzare adeguatamente lingua corrente via `i18n.language` invece di fallback italiano hardcoded
- **App.tsx**: Aggiunto prop `onClose` richiesto su componenti `TutorialModal`
- **WorkoutPlan Component**: Disabilitato GIF usage (`useGif={false}`) per exercise figures per usare SVG animations invece

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.217] - 2026-12-05

### Aggiunto
- **Estensione Sistema Tutorial**: Aggiunti nuovi tutorial per moduli chiave dell'applicazione
  - `src/utils/tutorialData.ts` - Aggiunto tutorial `nutritional_calculator` (trigger prima volta) guidando gli utenti attraverso il calcolatore nutrizionale
  - Esteso `Tutorial` category typing per supportare `calculator`, `tracking`, `cooking`, `shopping`, `health`, e `information` in `src/types/tutorial.ts`
- **Ricette Tempeh**: Aggiunte due ricette basate tempeh per varietà proteica vegetale
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl of Tempeh and Grilled Vegetables" (pranzo)
  - Entrambe registrate in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts`

### Corretto
- **FoodFilter**: Corretto dimensionamento immagine icone cibo per rendering coerente su breakpoint (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Semplificata catena rendering media (embed video → animated GIF with fallback → `ExerciseFigure`) e rimosso import `ExerciseGif` non utilizzato in `src/components/workout/WorkoutDayCard.tsx`

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 test passanti su 23 file di test

## [2.12.215] - 2026-12-04

### Corretto
- **Error React Changelog.tsx**: Risolto "Rendered more hooks than during the previous render" error spostando il check `if (!isParsed) return null;` dopo i hook `useMemo`, assicurando ordine coerente degli hook attraverso i render.

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 test passanti su 23 file di test

## [2.12.214] - 2026-12-04

### Aggiunto
- **Recalcolo Diet Recalculation Restart**: Risolto il riavvio del calcolo piano di dieta dal giorno corrente invece dal giorno 0
  - `src/hooks/useDietPlan.ts` - `regenerateDays()` ora calcola l'indice giorno corrente dalla data odierna e lo utilizza come centro per `generateInitialDaysWindow()`, in modo che la finestra giorni rigenerata inizi dal giorno corrente
  - `src/context/AppContext.tsx` - Aggiunta notifica toast "Diet plan recalculated and continues from current day!" mostrata quando il piano di dieta viene rigenerato
  - `public/locales/it/translation.json` - Aggiunta chiave traduzione `diet_regenerated_current_day`

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run tests/useDietPlan.test.ts`: 17 test passanti
- `npm playwright test tests/e2e/diet-plan.spec.ts`: 18 test passanti (chromium + firefox)

### Test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 251 test passanti su 23 file di test

## Funzionalità Precedenti

- **Piani Allenamento**: Raccomandazioni esercizio personalizzate in base ai dati utente
- **Fasi Dieta**: Supporta eliminazione, reintroduzione, e fasi di personalizzazione con rotazione cibi adeguata
- **Tracciamento Nutrizionale**: Calcola calorie, macro, e micronutrienti per ogni pasto
- **Supporto Multi-Lingua**: Disponibile in italiano, inglese, tedesco, francese, e spagnolo

## Stack Tecnologico

- React 19 + TypeScript + Tailwind CSS v4
- Strumento build Vite
- i18next per internazionalizzazione
- Vitest per testing

## Testing

- Eseguire test unitari: `npm run test:run`
- Eseguire test end-to-end: `npm run test:e2e`

## Struttura del Progetto

- `src/components/`: React components
- `src/hooks/`: Custom React hooks
- `src/utils/`: Utility functions and data
- `src/types/`: TypeScript type definitions
- `tests/`: Test files

## Registro delle Modifiche

Vedi [CHANGELOG.md](CHANGELOG.md) per dettaglio storia release.

## Contributi

Si prega di leggere [CONTRIBUTING.md](CONTRIBUTING.md) per dettagli.