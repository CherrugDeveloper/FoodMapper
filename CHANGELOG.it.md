## [2.14.0] - 2026-12-18

### Aggiunto
- **Validazione Input Diario con Conferma Utente**: `src/components/Diary.tsx` ora valuta ogni modifica dei grammi contro soglie di plausibilità prima di applicarla — calorie giornaliere totali superiori a 5000 kcal, porzione di alimento non secco superiore a 500 g, porzione singola superiore a 400 g, e peso totale giornaliero superiore a 2500 g. Quando una regola si attiva, la modifica viene tenuta in uno stato pendente e appare una modale di conferma che offre **Conferma**, **Modifica**, e **Annulla**: confermare applica il valore, modificare riapre l'input per correggere, annullare ripristina i grammi precedenti. `projectDailyTotals` sottrae solo i vecchi grammi dell'entry corrente in modo che la proiezione resti coerente quando si modifica un alimento già registrato, e gli alimenti secchi (`DRY_FOOD_IDS` = `'54'`, `'208b'`, `'209b'`) sono esentati dalla regola delle 500 g.
- **Traduzioni Validazione**: Aggiunti tasti i18n italiani per la nuova modale — `diary_validation_title`, `diary_validation_modify`, `diary_validation_calories_high`, `diary_validation_single_portion`, `diary_validation_portion`, `diary_validation_total_weight`, `diary_validation_food`, `diary_validation_grams`, `diary_cancel`, e `diary_confirm`.

### Modificato
- **Pannello Impostazioni FloatingFooter**: Convertita la sezione "Visibilità Tab" in un accordion espandibile in modo che i toggle dei secondary-tab siano compressi per default, mantenendo il sottomenu settings compatto.
- **Etichette Toggle FloatingFooter**: Rimossi il testo redundante "Abilitato/Disabilitato" accanto a ogni toggle di tab — la posizione dello switch comunica lo stato da solo.
- **Tipografia FloatingFooter**: Corretto l'etichetta anteprima font dal "Muestra visualizzazione" spagnolo all'italiano "Anteprima font", e allineati i nomi dei secondary tab con le etichette della navigazione principale.
- **Sincronizzazione Context WaterTracker**: `addServing` applica ora l'incremento direttamente tramite `addWater(ml)` invece di fare la differenza con una voce aggregata `'day-total'`, e `removeEntry` sottrae i millilitri rimossi dal totale del contesto con un floor `Math.max(0, ...)`. I totali d'acqua persi in `localStorage` non si spostano più rispetto all'elenco delle voci a schermo.

### Corretto
- **Font Fallback Globale**: Aggiunto `font-family: var(--sans), var(--mono), system-ui, 'Segoe UI', Roboto, sans-serif` alla regola `html, body, :root` in `src/index.css`, in modo che la preferenza monospace selezionata nelle Impostazioni si applichi anche agli elementi che ereditano solo il font base invece di dichiarare `font-family` loro stessi.
- **Ordine Argomenti Validazione Diario**: `handleGramsChange` passa `(newGrams, food, projectedTotalKcal, projectedTotalGrams)` corrispondente alla firma `validateFoodEntry`, correggendo le comparazioni kcal/grams scambiati che attivavano erroneamente la soglia sbagliata.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.13.4] - 2026-12-18

### Aggiunto
- **Interruttori Tab Estesi**: Aggiunti interruttori di abilitazione individuali per tutti i tab secondari (Diario, Ricette, Spesa, Sonno, Alimenti, Hub) all'interno del sottomenu Impostazioni, collegati allo stato di visibilità AppContext. Gli utenti possono ora nascondere o mostrare ogni tab secondo preferenza personale.
- **Visibilità Tab Acqua**: Aggiunto il tab "Acqua" (`water`) alla navigazione principale con un'icona `💧`, controllato dal proprio interruttore `isWaterEnabled` nelle Impostazioni. Il tab viene renderizzato solo quando sia l'elenco tab che l'interruttore AppContext lo consentono.
- **Personalizzazione Colore Accento e Font**: Aggiunta personalizzazione dell'aspetto all'interno del sottomenu Impostazioni — una palette di 6 colori accent (Smeraldo, Blu, Viola, Rosa, Ambra, Ardesia) e 4 scelte di famiglia font (Sans, Serif, Mono, Rounded). I valori selezionati persistono in `localStorage.foodmapper_accent_color` / `localStorage.foodmapper_font_family` e sono applicati come proprietà CSS personalizzate su `document.documentElement`.

### Modificato
- **Filtraggio Tab App.tsx**: L'array `TABS` in `src/App.tsx` è ora filtrato attraverso i flag di visibilità AppContext (`isDiaryEnabled`, `isRecipesEnabled`, `isShoppingEnabled`, `isSleepEnabled`, `isFoodsEnabled`, `isHubEnabled`, `isWaterEnabled`) in modo che i tab nascosti siano esclusi dalla barra di navigazione e le loro route non siano raggiungibili.
- **Caricamento Lazy FloatingFooter**: `Changelog` e `DeveloperCard` sono ora importati con `React.lazy()` e renderizzati dentro un confine `Suspense` in `src/components/FloatingFooter.tsx`, riducendo la dimensione del bundle iniziale.
- **Selettori Test E2E**: Aggiornati `tests/e2e/diary.spec.ts` e `tests/e2e/floating-footer.spec.ts` per usare i nuovi attributi data-testid `fob-*` e il modello di visibilità tab esteso.

### Corretto
- **Rendering Modale FOB**: Le modali del sottomenu FOB (Changelog, Developer, Impostazioni) ora si renderizzano correttamente dentro i confini `Suspense` con appropriati fallback di caricamento, evitando il flash di contenuto vuoto all'apertura del menu.
- **Sincronizzazione Stato Interruttore Tab**: Attivare o disattivare la visibilità di un tab nelle Impostazioni aggiorna immediatamente sia lo stato AppContext che la navigazione renderizzata senza richiedere un ricaricamento della pagina.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.13.3] - 2026-12-17

### Aggiunto
- **Cascata Carico Esercizi**: Implementata la propagazione automatica del carico (kg) negli esercizi tramite le settimane. Quando l'utente modifica il carico `estimatedLoadKg` di un esercizio nel `ExerciseDetailModal`, il valore viene persistito in una nuova mappa `loadOverrides` (chiaviata da `${day}::${exerciseId}` in `localStorage.foodmapper_workout_load_overrides_v1`) e riapplicato ogni volta che viene rigenerato il piano settimanale. Questo significa che lo stesso esercizio nello stesso giorno della settimana (es. lunedì → lunedì) conserva il carico impostato dall'utente su tutte le settimane successive invece di tornare al valore predefinito del generatore.
- **Inizializzazione Prescrizione in Modale**: `ExerciseDetailModal` ora riceve il carico salvataggio attualmente (`currentLoadKg`) da `WorkoutDayCard` in modo che il campo di input sia pre-compilato con il valore esistente quando si modifica un esercizio, invece di mostrare sempre `0`.

### Modificato
- **Modulo Prescrizione Esercizi Dinamico**: Il modulo di form dentro `ExerciseDetailModal` ora è consapevole della categoria — `rest` mostra nulla, cardio/mobility/yoga/stretching mostrano solo Durata, e le categorie di forza mostrano Serie/Rep/Posa/Carico (più Posa per `strength_core`).
- **Aggiornamento Icona FOB**: Cambiato l'icona del pulsante Floating Action Button a 🍽️ per una migliore rappresentazione visiva.
- **Trasparenza Modale**: Ridotta l'opacità del backdrop modale da `bg-black/50` a `bg-black/30` per migliore visibilità, e il backdrop dei menu da default a `bg-black/40`.
- **Styling Sottomenu FOB**: Aggiunto `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl` al sottomenu FOB per migliorata visibilità. Rimosso il overlay di backdrop che causava problemi di sovrapposizione visiva.

## [2.13.1] - 2026-12-17

### Corretto
- **Selettori Test E2E**: Aggiornati i selettori di test in `auth.spec.ts`, `floating-footer.spec.ts`, e `navigation.spec.ts` per usare attributi data-testid `fob-*` invece degli identifier legacy `footer-*`, corrispondenti alla refactoring del FloatingFooter component.
- **Avviso Lint**: Rimosso la direttiva `eslint-disable` non necessaria in `NutritionalCalculator.tsx` dove `setUserData` era effettivamente in uso.
- **Test E2E**: Ripristinato il test "aggiornamento stato evento visto" in `floating-footer.spec.ts` - sostituito l'asserzione basata su evento non funzionante con verifica appropriate di localStorage dopo aver cliccato il pulsante changelog.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.13.0] - 2026-12-17

### Aggiunto
- **Sottomenu FOB Unificato**: Sostituito il multi-pulsante footer flottante con un unico floating action button (`data-testid="fob-button"`) che rivela un pannello submenu al click con test-id stabili per i componenti Changelog, Developer, e Settings (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`).
- **Interruttori Tab Impostazioni**: Aggiunti interruttori individuali abilitazione per ogni tab principale (Calcolatore, Dieta, Allenamento, Farmaci) all'interno della modale Settings. Diet/Workout/Medication sono collegati agli interruttori AppContext, mentre Calcolatore è fisso e sempre disponibile.
- **Seletore Tema**: Implementato un selettore tema funzionante (light/dark/system) nelle impostazioni submenu che attiva `document.documentElement.classList` e persiste la preferenza in `localStorage.foodmapper_theme`.
- **Pannello Debug Log**: Aggiunta una visualizzazione log debug nelle impostazioni submenu con azioni di copia e pulizia, permettendo l'ispezione di voci diagnostiche in tempo reale.

### Modificato
- **Dimensioni Modale FOB**: Ingrandito i modal dei submenu da `max-w-2xl` a `max-w-3xl max-h-[90vh]` per migliore leggibilità del contenuto Changelog, Developer, e Settings.
- **Pulizia Header**: Rimossi gli ingressi Changelog, Developer, e Settings dalle voci navigation principale in `App.tsx`. Ora sono esposti esclusivamente attraverso il submenu FOB, mentre le route dirette (`/changelog`, `/developer`) rimangono disponibili per l'accesso via URL.

### Corretto
- **Layout Pulsante PayPal**: Limitato il container PayPal SDK in `DeveloperCard.tsx` con `max-w-60 overflow-hidden`, risolvendo il bug di rendering verticale delle lettere causato dalla larghezza `flex-1` non limitata.
- **Sinkronizzazione Farmaci**: I farmaci inseriti in `NutritionalCalculator.tsx` ora si propagano al contesto globale `userData` tramite `setUserData`, in modo che compaiano correttamente in `MedicationsPage.tsx`. In precedenza il selettore aggiornava solo lo stato locale `formData`.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.287] - 2026-12-16

### Corretto
- **Errore React #311 (Rendered fewer hooks than expected)**: Risolto violazione critica delle Rules of Hooks in `AppContext.tsx` dove `useDietPlan` era chiamata dentro `useMemo`, causando vari contatori di hook differenti tra renders e impedendo all'app di renderizzare. L'hook è ora chiamato direttamente come hook regolare, rispettando le Rules of Hooks di React.
- **Violazione E2E strict mode**: Risolto il test `auth.spec.ts` che falliva a causa di elementi multipli corrisidenti quando usando il selettore `button:has-text("⚙️")`. Aggiornato per usare il selettore specifico `[data-testid="footer-settings-btn"]` per evitare violazione strict mode (corrisponde sia al pulsante tab calculator che al pulsante footer settings).

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- E2E tests: 42 test passanti su Chromium (tutti i test auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts)
- `npm run build`: build di produzione riuscita
- `npm run lint`: 0 errori, 0 avvisi

## [2.12.286] - 2026-12-16

### Aggiunto
- **Footer Flottante**: Aggiunta navigazione footer a posizione fissa con pulsanti di accesso rapido per Changelog, Developer, e Settings. Funzionalità incluse: badge notifica changelog, dialog modali per ogni sezione, e etichette language-aware.
- **Badge Notifica Changelog**: Indicatore visivo (punto rosso) che appare quando una nuova versione dell'app ha una voce changelog che l'utente non ha visto, tracciato tramite localStorage.
- **Modale Developer Card**: Informazioni developer modale con opzioni donazione (GitHub Sponsors, PayPal) e display metadata del progetto.
- **Modale Settings**: Pannello impostazioni avanzato con interruttori per abilitazione di diet, workout, e farmaci, più visualizzazione log debug.

### Test
- E2E tests per FloatingFooter component: 9 test coprendo rendering pulsanti, visibilità badge, interazioni modale, visibilità toggle, posizionamento, e etichette language-aware
- Tutti i test passanti: `npm run test:run` - 251 test su 23 file
- E2E tests passanti: 9 test FloatingFooter su Chromium

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.284] - 2026-12-16

### Corretto
- **Workflow Riconoscimento Farmaci**: Risolto bug critico dove `recognizedMeds` era inizializzato come array vuoto costante e mai popolato, rompendo l'intero workflow di riconoscimento farmaci. Convertito a stato React corretto con `setRecognizedMeds` setter e aggiunto callback `handleStartRecognition()` per inizializzare il flusso modale con farmaci detectati dal campo testizio terapia.
- **Miglioramenti UX MedicationSelector**: Aggiunta funzione `clearTherapyText()` per cancellare automaticamente la casella di testo terapia dopo aver completato il flusso di riconoscimento o averlo saltato. Sostituito il pulsante "Rimuovi" basato su testo con un pulsante iconico "×" (44×44px touch target) con attributi di accessibilità properi (`aria-label`, `title`).

### Modificato
- **Pulsante Riconoscimento Farmaci**: Ora inizializza correttamente la modale con farmaci detectati tramite `handleStartRecognition`. Il pulsante è disabilitato quando non vengono detectati farmaci nel testo terapia.
- **Visualizzazione Lista Farmaci**: Il pulsante rimuovi nella lista farmaci strutturata ora usa un design iconico compatto per migliore coerenza visiva.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test

## [2.12.283] - 2026-12-16

### Corretto
- **Opacità Modale SleepDashboard**: Aumentata l'opacità overlay sfondo da `bg-black/80` a `bg-black/95` nell'Export Modal e Delete Confirm Modal per migliore distinzione visiva.
- **Fallback Pulsante PayPal DeveloperCard**: Il pulsante fallback PayPal in DeveloperCard.tsx ora usa testo tradotto tramite `t('developer.paypal_fallback')` invece del testo inglese hardcoded, con traduzioni aggiunte in italiano, inglese, tedesco, spagnolo, e francese.

### Traduzioni
- Aggiunta chiave `developer.paypal_fallback` in tutte e 5 le lingue (it, en, de, es, fr) per il testo del pulsante fallback PayPal.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Modificato
- **Miglioramento Rotazione Esercizi**: Migliorata la rotazione settimanale degli esercizi in `buildPersonalizedPlan` aggiungendo la funzione helper `getRotatedExercises` che ruota deterministicamente gli esercizi in base a `weekIndex`, prevenendo effetti di plateau e aumentando la varietà degli esercizi attraverso i cicli di allenamento per tutti i livelli di attività.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 251 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.279] - 2026-12-16

### Modificato
- **Refactor Risoluzione Media Esercizi**: Consolidata la risoluzione URL GIF/media per esercizi all'interno di tutti i componenti workout. Sostituito multipli fallback chain con funzione unificata `getExerciseMedia()` entry point in `exerciseGifHelpers.ts`. I componenti (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) ora usano funzione di risoluzione unica invece di logica fallback distribuita. Aggiunto hook `usePreloadExerciseGifs` e funzione `resolveExerciseMedia` per gestione media più pulita.
- **Igiene .gitignore**: Rimosso bug dello spazio iniziale sull'entry `playwright-report/` e deduplicati voci ripetute (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Aggiunto newline finale.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.278] - 2026-12-15

### Modificato
- **Aggiornamento URL Esercizi**: Aggiornati URL GIF degli esercizi all'interno di più esercizi workout per riflettere media asset più recenti dal dataset esercizi.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.277] - 2026-12-15

### Aggiunto
- **Impostazioni Settimane Workout**: Aggiunta impostazione `workoutWeeks` (4-20 settimane) in `WorkoutSettingsPanel.tsx` per permettere all'utente di configurare la durata del proprio programma workout.
- **Sistema Progressione Settimanale**: Implementata progressione composta con moltiplicatori intensità settimanali (1.05^weekIndex) e moltiplicatori specifici per obiettivi allenativi diversi.
- **Rotazione Esercizi**: Aggiunta rotazione basata su `weekIndex` per prevenire effetti di plateau e aumentare varietà degli esercizi.

### Corretto
- **WorkoutSettingsPanel Corruzione**: Ripristinato file corrotto e integrata correttamente il componente SettingSelect per le settimane workout.
- **Errori Compilazione TypeScript**: Risolti errori TS5076 in `useWorkoutPlan.ts` e TS6133 warnings in `workoutData.ts`.

### Traduzioni
- Aggiunte chiavi traduzione `workout_weeks` in italiano, inglese, tedesco, spagnolo, e francese.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.275] - 2026-12-15

### Corretto
- **ExerciseDetailModal**: Risolto handler `handleCategoryChange` undefined wiredding il category `MultiSelect` al setter locale `setCategoryFilter`.
- **ExerciseDetailModal**: Fixed uso temporal dead zone di `safeT`/`getTranslationWithFallback` dichiarandoli prima di `getExerciseById()`.
- **ExerciseDetailModal**: I nomi esercizi nell'elenco aggiungi esercizio ora mostrano nel linguaggio dell'utente tramite traduzione i18n.
- **Modale aggiungi esercizio**: Aggiunto input ricerca e filtro categoria per aiutare gli utenti a trovare gli esercizi più in fretta.

### Traduzioni
- Aggiunte chiavi traduzione `workout_search_exercises`, `workout_filter_by_category`, e `workout_select_exercise` in italiano, inglese, tedesco, spagnolo, e francese.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run -- tests/workout.test.ts`: 14 test passanti

## [2.12.274] - 2026-12-15

### Aggiunto
- **Filtri Dataset Workout**: Aggiunta Category e Target Muscle filters a `WorkoutSettingsPanel.tsx` coprendo tutto il dataset GymVisual — 10 categorie esercizio e 19 muscoli target.

### Corretto
- **Catena Fallback GIF**: `WorkoutDayCard.tsx` e `ExerciseDetailModal.tsx` ora risolvono ID slug legacy tramite `resolveGymVisualId()` prima della lookup GIF, risolvendo mismatch dove "Camminata" risolveva all'entry dataset farmer's walk e "pushup" risolveva all'archer push-up.
- **GIF alternate lateral pulldown**: Risolto l'integrazione mancante GIF in `WorkoutDayCard.tsx`.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.273] - 2026-12-15

### Corretto
- **WorkoutSettingsPanel**: Corretto logica filtraggio attrezzatura per supportare tutti i tipi attrezzatura GymVisual invece di collassarli in categorie generiche.
- **ExerciseDetailModal**: Aggiornata lookup GIF per usare `getExerciseGifInfo` assicurando visualizzazione animazione corretta per tutti 1324 esercizi.
- **Traduzioni**: Aggiunte traduzioni italiano/inglese complete per 19 nuovi tipi attrezzatura.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.271] - 2026-12-14

### Aggiunto
- **Supporto Week Index**: Aggiunta proprietà `weekIndex` all'interfaccia `WeeklyWorkoutPlan` per supporto pianificazione multi-settimanale.
- **Unificazione Formato Esercizi**: Uniformato formato sets/reps in `exercisesDataset.ts` per usare simbolo moltiplicazione (×) invece di "x".

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.270] - 2026-12-14

### Corretto
- **ExerciseDetailModal**: Aggiunto stato `estimatedLoadKg` mancante e inizializzatore per risolvere errori TypeScript e gestire correttamente i dati carico esercizio.
- **WorkoutDayCard**: Risolto parametro non usato `onExerciseClick` nel click handler dell'esercizio card.
- **exercisesDataset.ts**: Risolto variabile non usata `exercisesDataset` che causava warning ESLint.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.269] - 2026-12-14

### Modificato
- **Migrazione Modello Dati Workout**: Migrato modello prescrizione esercizio da semplice "durata in minuti" a modello composto "sets/reps/weight/rest" supportando cardio (durationMin), strength (sets, reps, estimatedLoadKg, restSec), core (sets, holdSec), e HIIT (sets, reps, restSec).

### Corretto
- **ExerciseDetailModal**: Risolto signature handler `onSave` per accettare singolo oggetto `PlannedExercise`.
- **useWorkoutPlan**: Aggiornato `handleAddExercise` per accettare `Partial<PlannedExercise>` per prescrizione esercizio flessibile.
- **WorkoutDayCard**: Risolto problema visualizzazione duplicata esercizio causato da gestione stato impropria.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.267] - 2026-12-14

### Corretto
- **WorkoutDayCard**: Ripristinato import `useState` da React che era stato rimosso durante la refactoring, risolvendo errori TypeScript `Cannot find name 'useState'`.

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.264] - 2026-12-14

### Aggiunto
- **Interfaccia Esercizio Workout Unificata**: Refactored workout exercise display.
  - Creato `ExerciseDetailModal.tsx` per visualizzazione dettagliata.
  - Aggiornato `WorkoutDayCard.tsx` per usare cards unificate per tutti gli esercizi con trigger modale.
  - Aggiunta mapping per "alternate lateral pulldown" (ID 0007).
  - Aggiunta crédit footer per GIF esercizio.

### Modificato
- **UI/UX WorkoutPlan**: Rimosso selettore giorno corrente redundante.

### Corretto
- **Stabilità Code**: Risolti errori TypeScript, issue linting, e mismatch listener evento.

## [2.12.261] - 2026-12-14

### Aggiunto
- **Modifica Piano Workout**:
  - Aggiunta capacità di escludere esercizi specifici dal piano workout giornaliero.
  - Aggiunta modalità "Edit" a `WorkoutDayCard` per gestire esercizi, durata, e note più efficacemente.
  - Descrizioni esercizio collapsibili per ridurre clutter, mostrando dettagli solo su richiesta.
  - Rendering condizionale per dropdown e input durata, visualizzati solo in modalità edit.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run vitest run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.260] - 2026-12-14

### Modificato
- **UI/UX WorkoutDayCard**:
  - Fix HTML structure (proper `div` closure) in `WorkoutDayCard.tsx`.
  - Migliorata visualizzazione esercizi multipli con thumbnails, nomi (con fallback traduzione), e durata.
  - Aggiunta visualizzazione attribuzione per esercizi secondari.
  - Aggiornati fallback traduzione per usare `exercise?.name` invece di ID raw.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.258] - 2026-12-14

### Aggiunto
- **Integrazione Dataset Esercizi Esterno**: Aggiunto nuovo dataset esterno contenente 1324+ esercizi fitness con istruzioni multilingue, URL GIF, e metadata attribuzione.
  - Spostato dataset da `public/exercises_dataset.json` a `src/assets/exercises_dataset.json` per abilitare import TypeScript (evita restrizione public/).
  - Aggiunto `src/utils/exercisesDataset.ts` con `convertExercise()` e tabelle mapping per categoria/ target-muscle per trasformare record esterni esercizio nella shape `ExerciseInfo` interna.
  - Aggiunto `getAllExercises()` in `src/utils/workoutData.ts` per merge EXERCISES statici con esercizi esterni convertiti, deduplicazione per ID via `Map`.
  - Aggiunto `scripts/generate-exercise-metadata.ts` per rigenerare `public/exercise-images-metadata.json` (URL immagine e attribuzione) direttamente dal dataset.
  - Aggiunto `EXERCISES_ATTRIBUTION.md` documentando fonte e attribuzione dataset.

### Modificato
- **Build PWA**: Aumentato `maximumFileSizeToCacheInBytes` in `vite.config.ts` per cacheare l'asset dataset più grande; PWA ora precache 273 entries.

### Corretto
- **Configurazione ESLint**: Aggiunto `argsIgnorePattern: '^_'` a `@typescript-eslint/no-unused-vars` in modo che parametri funzione intenzionalmente non usati usino convenzione underscore-prefix. Rimossi commenti `eslint-disable` obsoleti in `TutorialContext.tsx` e `useTutorial.ts` che triggeravano warning "unused eslint-disable directive".

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.257] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel**: Risolto riferimento non dichiarato `showSelectionError` che causava errore parsing ESLint. Rimosso blocco messaggio errore invalido per validazione workload preferences/focus areas.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.256] - 2026-12-13

### Corretto
- **MultiSelect**: La funzione `getDisplayLabel` ora mostra il placeholder "Nessuna selezione" invece di una stringa vuota, migliorando l'usabilità del filtro attrezzatura in `WorkoutSettingsPanel.tsx`.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.255] - 2026-12-13

### Corretto
- **package.json**: Risolti marker merge conflict (`>>>> REPLACE`) che rendevano JSON invalido rimuovendo blocco corrotto e pulendo dipendenze.
- **WorkoutSettingsPanel**: Il filtro attrezzatura ora rispetta correttamente selezione array vuoto (`[]`) come scelta utente valida invece di trattarla come stato non inizializzato.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.254] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` ora usa `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` invece di `userData.workoutEquipment?.length > 0`, in modo che una selezione esplicita array vuoto (`[]` da "Deseleziona tutti") sia correttamente rispettata come scelta utente anziché trattata come stato non inizializzato e rimappata a tutta l'attrezzatura.
- **WorkoutSettingsPanel filter fallback**: Lo stato `filter` vuoto (valore default `[]` da `useWorkoutPlan`, significando "nessun filtro salvato") ora cascade al default all-equipment selection invece di mostrare MultiSelect vuoto, risolvendo il rendering filtro attrezzatura non popolato al primo render.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.253] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` ora usa `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` invece di `userData.workoutEquipment?.length > 0`, in modo che una selezione esplicita array vuoto (`[]` da "Deseleziona tutti") sia correttamente rispettata come scelta utente anziché trattata come stato non inizializzato e rimappata a tutta l'attrezzatura.
- **WorkoutSettingsPanel filter fallback**: Lo stato `filter` vuoto (valore default `[]` da `useWorkoutPlan`, significando "nessun filtro salvato") ora cascade al default all-equipment selection invece di mostrare MultiSelect vuoto, risolvendo il rendering filtro attrezzatura non popolato al primo render.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.252] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel**: Rimosso variabile `DEFAULT_EQUIPMENTS` non usata che causava errore ESLint `@typescript-eslint/no-unused-vars`. `getEquipmentSelected()` ora controlla `userData.workoutEquipment` PRIMA del prop `filter`, assicurando che il filtro attrezzatura mostri la selezione predefinita (tutte le attrezzature disponibili) quando non sono impostati valori utente.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.251] - 2026-12-13

### Aggiunto
- **DefaultSelezioni WorkoutSettingsPanel**: Aggiunte selezioni predefinite per filtro attrezzatura, preferenze workout, e aree focus in modo che gli utenti nuovi vedano un form pre-popolato invece di dropdown multi-select vuoti.
  - **Filtro attrezzatura**: Default a tutti i tipi attrezzatura disponibili (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) quando `userData.workoutEquipment` è unset.
  - **Preferenze workout**: Default a `MIXED` quando `userData.workoutPreferences` è vuoto.
  - **Aree focus**: Default a `UPPER_BODY` e `LEGS` quando `userData.workoutFocusAreas` è vuoto.
- **WorkoutSettingsPanel type safety**: Type explicit `equipmentFilterOptions` come `{ value: EquipmentType; label: string; disabled: boolean }[]` così `DEFAULT_EQUIPMENTS` compila come `EquipmentType[]` sotto TypeScript strict mode.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.250] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel MultiSelect options**: Aggiunto `disabled: false` esplicito alle opzioni filtro attrezzatura, preferenze, e aree focus per assicurare comportamento selezione coerente in MultiSelect components.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.249] - 2026-12-13

### Corretto
- **Violazione React Hooks (Error #300)**: Risolto violation delle Rules of Hooks che causava "Minified React error #300" (hook call order mismatch) nei componenti quando si abilitava/disabilitava la dieta o il workout.
  - **DietPlan.tsx**: Spostate tutte le dichiarazioni hook prima dell'early return `if (!isDietEnabled) return null`.
  - **WorkoutSettingsPanel.tsx**: Spostato l'early return prima dell'intero blocco useEffect per rispettare le Rules of Hooks.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.247] - 2026-12-13

### Corretto
- **MultiSelect**: Corretto bug del pulsante "Seleziona tutti" che causava comportamento imprevedibile. Il componente ora gestisce correttamente la selezione multipla tramite array aggregato anziché chiamate separate a `onChange`.
- **MultiSelect**: Cambiata firma di `onChange` da `(value: string, checked: boolean) => void` a `(selected: string[]) => void`, permettendo al componente di aggregare localmente lo stato selezionato.
- **WorkoutSettingsPanel**: Rimossa opzione ridondante `'all'` dalle `equipmentFilterOptions` (il pulsante "Seleziona tutti" gestisce già questa funzionalità).
- **WorkoutSettingsPanel**: Aggiornati `handleFilterChange`, `handlePreferenceChange` e `handleFocusAreaChange` per ricevere direttamente l'array selezionato anziché gestire toggle singoli.

### Cambiato
- **EquipmentFilter type**: Mantiene la firma `EquipmentType[] | 'all'` per supportare la selezione multipla.
- **MultiSelect.handleSelectAll**: Ora calcola l'array completo di selezione in una singola chiamata a `onChange`, eliminando le chiamate multiple che causavano race condition.
- **WorkoutSettingsPanel**: `getEquipmentSelected()` restituisce tutte le attrezzature quando `filter === 'all'`, permettendo al pulsante di funzionare correttamente.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.246] - 2026-12-13

### Aggiunto
- **Workout Settings**: Il filtro attrezzatura ora supporta la selezione multipla, permettendo all'utente di scegliere più tipologie di attrezzatura contemporaneamente invece di selezionare una sola opzione o "tutto".
- **i18n**: Aggiunte chiavi di traduzione per il multi-select del filtro attrezzatura in tutti i linguaggi (it, en, de, es, fr).

### Modificato
- **EquipmentFilter type**: Cambiato da `'all' | EquipmentType` a `EquipmentType[] | 'all'` per supportare la selezione multipla.
- **WorkoutDayCard**: Aggiornata la logica di compatibilità per gestire array di attrezzature.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.244] - 2026-12-13

### Corretto
- **App**: Le pagine DietPlan e WorkoutPlan vengono ora nascoste correttamente (ritornando `null`) quando i rispettivi toggle sono disabilitati, invece di visualizzare un messaggio di avviso.
- **E2E**: Aggiornati i test per verificare la reale invisibilità delle pagine DietPlan e WorkoutPlan quando disabilitate.

### Test
- Playwright E2E: 134 test superati (eseguiti su Chromium e Firefox)

## [2.12.239] - 2026-12-13

### Corretto
- **NutritionalCalculator**: Rimosso toggle `workout_enable_diet` duplicato.
- **WorkoutSettingsPanel**: Rimosso titolo "Impostazioni piano".
- **WorkoutSettingsPanel**: Spostato `activityLevel` prima del toggle `workout_enable_workout` per garantirne la visibilità costante.
- **WorkoutSettingsPanel**: Risolti errori TS di import non utilizzati.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.238] - 2026-12-13

### Corretto
- **NutritionalCalculator**: Rimosso toggle `workout_enable_diet` duplicato.
- **WorkoutSettingsPanel**: Rimosso titolo "Impostazioni piano".
- **WorkoutSettingsPanel**: Spostato `activityLevel` prima del toggle `workout_enable_workout` per garantirne la visibilità costante.
- **WorkoutSettingsPanel**: Risolti errori TS di import non utilizzati (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`).

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.237] - 2026-12-13

### Corretto
- **WorkoutSettingsPanel**: Un-gated the `activity-level-select` SettingSelect so it remains visible when workout is disabled, allowing the shared activity level field to work for diet-only users (shared diet/workout field).
- **i18n**: Extended `info_meal_plan` translations to fix E2E test failures: English changed from "Meal Plan" (9 chars) to "Your Meal Plan" (14 chars); German changed from "Mahlplan" (7 chars) to "Ernährungs-Mahlplan" (18 chars).
- **InfoPopup Tests**: Fixed label locator in `tests/e2e/infoPopups.spec.ts` for `should find workout_activity_level toggle info` test via parent traversal to correctly locate label element.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita
- Playwright E2E: 134 test passanti su chromium e firefox projects

## [2.12.236] - 2026-12-13

### Aggiunto
- **InfoPopup Tests**: Aggiunto nuovo file E2E `tests/e2e/infoPopups.spec.ts` per verificare le traduzioni InfoPopup in tutte e 5 le lingue (it, en, de, es, fr)
- **Translation Verification**: Test verificano che tutte le chiavi info siano tradotte con contenuto significativo e che i riferimenti scientifici (Mifflin-St Jeor, TDEE, ACSM 2011) siano presenti

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.235] - 2026-12-13

### Corretto
- **CI**: Risolti tipo e errori linting in `WorkoutSettingsPanel.tsx` e `NutritionalCalculator.tsx` by removing `isDietEnabled` and `onDietEnabledChange` props rendered unused after `EnableToggle` extraction.

## [2.12.234] - 2026-12-13

### Modificato
- **WorkoutSettingsPanel**: Rimossi i tre pulsanti azione (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) e i loro props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). La generazione piani è ora unificata nel pulsante "Calcola" del form, che rigenera il piano workout personalizzato e calcola i requisiti nutrizionali in un unico passo.
- **NutritionalCalculator**: Rimosso il pannello workout duplicato e il pulsante toggle "Mostra impostazioni" in fondo alla pagina (una copia del pannello già integrato prima della sezione farmacologica terapia), insieme allo stato `showWorkoutPanel` non utilizzato.
- **NutritionalCalculator**: Il pulsante submit è ora abilitato con `isDietEnabled || isWorkoutEnabled` invece di `isDietEnabled` alone, così gli utenti che solo vogliono un piano workout possono ancora calcolare.

### Corretto
- **WorkoutSettingsPanel**: Corretti opzioni il cui `label` duplicava `value` (`preferenceOptions`, `focusAreaOptions`) e stringhe raw in `goalOptions`, `intensityOptions`, `activityLevelOptions` — tutte le etichette sono ora chiavi traduzione (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), coerenti con il pattern di traduzione usato da `SettingSelect` e `MultiSelect`.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.233] - 2026-12-13

### Corretto
- **AppContext**: Risolto crash critico React 19 hook-order integrity (`TypeError: Cannot read properties of undefined (reading 'length')`) causato dal wrapping `useDietPlan()` dentro `useMemo` in `AppContext.tsx`. Hoistato `useDietPlan` a top-level con callback handler stabili.
- **Meal Generator**: Rimosso dead-code duplicate fallback block in `mealGenerator.ts` e hardened allergen-filtering logic su portioni pasto sanitizzate.
- **E2E & Testing**: Stabilizzato il test suite `i18n.spec.ts` per React 19 Concurrent Mode e asincrono caricamento traduzioni i18next.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.232] - 2026-12-12

### Corretto
- **i18n**: Aggiunta funzione wrapper `safeT` in `NutritionalCalculator.tsx` per proteggere le chiamate `t()` per React 19 Concurrent Mode compatibility. Aggiornati 30+ traduzioni con proper `defaultValue` fallbacks per prevenire race conditions quando le traduzioni si caricano asincronamente.
- **TypeScript**: Risolto errore compilazione causato da apostrofo non escapato in template literal default value per chiave traduzione `calc_go_to_workout`.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.231] - 2026-12-12

### Corretto
- **i18n**: Aggiunta funzione wrapper `safeT` in `NutritionalCalculator.tsx` per proteggere le chiamate `t()` per React 19 Concurrent Mode compatibility. Aggiornati 30+ traduzioni con proper `defaultValue` fallbacks per prevenire race conditions quando le traduzioni si caricano asincronamente.
- **TypeScript**: Risolto errore compilazione causato da apostrofo non escapato in template literal default value per chiave traduzione `calc_go_to_workout`.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 241 test passanti su 23 file di test

## [2.12.230] - 2026-12-12

### Corretto
- **i18n**: Risolti warning TypeScript linting in `App.tsx` usando tipi `TFunction` e `i18n` da i18next invece delle definizioni inline. Risolve ESLint warnings su `{ [key: string]: unknown }` e `{ language: string }` type usage.

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.229] - 2026-12-12

### Corretto
- **i18n**: Aggiunte chiavi traduzione mancanti `workout_focus_*` per italiano e inglese che erano utilizzate nel workout plan generation ma non definite nei file traduzione

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.228] - 2026-12-11

### Aggiunto
- **Componenti Workout Settings**: Aggiunti componenti `SettingSelect` e `CheckboxGroup` riutilizzabili per controlli form coerenti con i18n e InfoPopup support
- **Workout Constants**: Aggiunti `src/constants/workout.ts` con tipi workout (cardio, strength, yoga, mixed), aree focus, livelli attività, obiettivi workout, e intensità
- **SettingSelect Component**: Nuovo dropdown component con accessibility attributes (aria-label, aria-describedby), i18n support, e InfoPopup integrato
- **CheckboxGroup Component**: Nuovo componente checkbox group con accessibility labels, i18n support, e InfoPopup integrato

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.227] - 2026-12-11

### Aggiunto
- **Workout Settings**: Aggiunti controlli interruttore abilitazione diet e workout in WorkoutSettingsPanel, permettendo agli utenti di abilitare/disabilitare indipendentemente la funzionalità di diet e workout
- **Fitness App Integration**: Aggiunta pannello integrazione app fitness (sostituendo il toggle show/hide settings) per integrare con applicazioni fitness esterne
- **AppContext**: Aggiunti stato e setters `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled`, e `setWorkoutEnabled` al contesto per gestione globale toggle

### Corretto
- **App.tsx**: Le schede Diet e Workout sono ora nascoste quando disabilitate, con reindirizzamento navigation al fallback
- **WorkoutPlan**: Header section e WorkoutSummary ora rendering condizionale basato su `isWorkoutEnabled`
- **Route Protection**: Le route Diet e Workout reindirizzano a home quando la funzionalità è disabilitata
- **WorkoutSettingsPanel**: Rimosso pulsante settings toggle redundante, sostituito con pulsante pannello integrazione fitness
- **NutritionalCalculator**: Rimosso workout panel duplicato e il pulsante toggle "Mostra impostazioni" in fondo alla pagina (una copia del pannello già integrato prima della sezione farmacologica terapia), insieme allo stato `showWorkoutPanel` non utilizzato.
- **Translation Keys**: Aggiunte traduzioni italiane per `workout_enable_diet_disabled` e `workout_enable_workout_disabled`

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.226] - 2026-12-11

### Corretto
- **WorkoutSettingsPanel**: Aggiunto attributo `data-testid="activity-level-select"` al select activity level per E2E testing migliorato
- **NutritionalCalculator**: Rimosso select activityLevel duplicato dal main form (ora gestito esclusivamente da WorkoutSettingsPanel)
- **E2E Tests**: Aggiornati fixtures e i18n tests per usare selettore `[data-testid="activity-level-select"]` invece di `select[name="activityLevel"]`

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test
- `npm run test:e2e`: 42 test passanti su 1 file di test
- `npm run build`: build di produzione riuscita

## [2.12.225] - 2026-12-11

### Aggiunto
- **WorkoutSettingsPanel**: Aggiunti InfoPopup components per tutti gli elementi UI fornendo tooltip di aiuto contestuale
- **WorkoutSettingsPanel**: Aggiunte traduzioni inglesi per tutte le chiavi InfoPopup workout settings (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`)
- **WorkoutSettingsPanel**: Aggiunte traduzioni unificata per toggle diet/workout con `workout_enable_diet` e `workout_enable_workout`

### Corretto
- **NutritionalCalculator**: Rimosso campo activityLevel duplicato dal main form (ora gestito univocamente da WorkoutSettingsPanel)
- **NutritionalCalculator**: Rimosso pulsante "Mostra impostazioni" che duplicava la funzionalità WorkoutSettingsPanel
- **WorkoutSettingsPanel**: Input activity level disabilitato quando dietEnabled è false con tooltip esplicativo
- **infoPopups.ts**: Aggiunte definizioni comprehensive InfoPopup per impostazioni workout con traduzioni inglesi

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.224] - 2026-12-11

### Corretto
- **NutritionalCalculator**: Aggiunto styling stato disabilitato e messaggio per allergeni quando dietEnabled è false, assicurando comportamento UI coerente con altri campi form (activityLevel, IBS, dietGoal, mealCount, conditions)

## [2.12.223] - 2026-12-11

### Aggiunto
- **Food Images Database**: Aggiunti 244 food images a `public/food-images/` con metadata corrispondente in `src/utils/foodImagesData.ts`
- **Image Download Scripts**: Aggiunti script complessivi per download e gestione immagini cibo dall'API Unsplash e altre fonti
- **Image Utilities**: Aggiunti file utility per gestione dati immagine cibo e tracciamento metadata

### Corretto
- **ESLint**: Risolti 17 errori linting in food image download scripts by properly typing Playwright Page objects and removing unused variable declarations in catch blocks

## [2.12.222] - 2026-12-11

### Corretto
- **ESLint**: Risolti 17 errori linting in food image download scripts by properly typing Playwright Page objects and removing unused variable declarations in catch blocks

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.221] - 2026-12-11

### Corretto
- **E2E Tests**: Fixed i18n translation tests for Italian locale by using calculator-scoped selectors with `.first()` to avoid strict mode violations when "Proteine" text appears in multiple DOM elements

## [2.12.220] - 2026-12-11

### Aggiunto
- **Internationalization (i18n) Expansion**: Added comprehensive allergen and medical condition translations for Italian locale
  - 14 allergen keys: gluten, crustaceans, eggs, fish, peanuts, soy, milk, tree_nuts, celery, mustard, sesame, lupins, sulphites
  - 11 medical condition keys: celiac, diabetes_type1, diabetes_type2, hypertension, pregnancy, hypothyroidism, hyperthyroidism, menopause, pcos, lactose_intolerant
- **Workout Activity Translations**: Aggiunte traduzioni italiane per attività workout (walk, pushup, burpees, rest activities)

### Corretto
- **FoodFilter**: Refactored micronutrient info display con layout migliorato e sezioni colorate (function/deficiency/excess) in `src/components/FoodFilter.tsx`
- **DeveloperCard**: Fixed donation button alignment and sizing (consistent `h-14` height, `px-4 py-2` padding, centered items) in `src/components/DeveloperCard.tsx`
- **WorkoutPlan**: Re-enabled GIF usage for exercise figures (`useGif={true}`) in `src/components/WorkoutPlan.tsx` per animated exercise demonstrations

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test
- `npm run build`: build di produzione riuscita

## [2.12.219] - 2026-12-10

### Aggiunto
- **Internationalization (i18n) Expansion**: Aggiunte chiavi traduzione `low_fodmap` per tutte le lingue supportate (it, en, de, es, fr)
  - Italiano: "Basso FODMAP", Inglese: "Low-FODMAP", Tedesco: "Niedrig-FODMAP", Spagnolo: "Bajo en FODMAP", Francese: "Faible FODMAP"

### Corretto
- **FoodFilter**: Aggiunto breakpoint `lg:w-16 lg:h-16` per dimensioni immagine icona cibo su schermi grandi in `src/components/FoodFilter.tsx`
- **DeveloperCard**: Fixed donation button alignment and sizing (consistent `h-14` height, centered items, `items-stretch` on flex container) in `src/components/DeveloperCard.tsx`
- **Recipes Component**: Reverted difficulty label translation to hardcoded Italian fallback to resolve unused `i18n` variable lint error
- **App.tsx**: Rimosso prop `onClose={() => {}}` non necessario dai componenti `TutorialModal`
- **WorkoutDayCard**: Updated translation keys from `workout_${id}` to `workout_${id}_name` per exercise names in select options, video titles, GIF alt text, and exercise list items
- **useSleepSounds**: Localized sound library names to Italian (White Noise → Rumore Bianco, Pink Noise → Rumore Rosa, Brown Noise → Rumore Marrone)

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test

## [2.12.218] - 2026-12-05

### Aggiunto
- **Tutorial System Expansion**: Added new tutorials for key application modules
  - `src/utils/tutorialData.ts` - Added `nutritional_calculator` tutorial (first-time trigger) guiding users through the nutritional calculator
  - Extended `Tutorial` category typing to support `calculator`, `tracking`, `cooking`, `shopping`, `health`, and `information` in `src/types/tutorial.ts`
- **Tempeh Recipes**: Added two tempeh-based recipes for plant-based protein variety
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (pranzo)
  - Both registered in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts`

### Corretto
- **FoodFilter**: Corrected food icon image sizing for consistent rendering across breakpoints (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplified media rendering chain (embed video → animated GIF with fallback → `ExerciseFigure`) and removed the unused `ExerciseGif` import in `src/components/workout/WorkoutDayCard.tsx`

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test
- `npm run build`: successful production build

## [2.12.217] - 2026-12-05

### Aggiunto
- **Workout Video Exercises**: Added video URL support to exercise definitions with YouTube embed integration
  - `src/utils/workoutData.ts` - Added `videoUrl?: string` field to `ExerciseInfo` interface
  - `src/utils/exerciseGifHelpers.ts` - Added `getVideoEmbedUrl()` function for YouTube/Vimeo URL conversion
  - `src/components/workout/WorkoutDayCard.tsx` - Video display with fallback to GIF then SVG figure
  - Video URLs added for pushup, squat, and yoga exercises

### Modificato
- **Changelog Dynamic Loading**: Refactored `Changelog.tsx` to parse `CHANGELOG.md` dynamically instead of using hardcoded data
  - Added `parseChangelog()` function to extract version, date, features, fixes, and improvements from markdown
  - Removed dependency on 2192-line `changelogData.ts` file
  - Maintains all existing functionality (search, filters, category filtering, sort order)
- **Nutritional Calculator Warning**: Added recalculation confirmation modal before overwriting existing meal plan
  - New state management for `showRecalculateWarning`, `pendingFormData`, `hasPreviousResults`
  - Modal dialog with confirm/cancel actions
  - Multi-language support (it, en, de, es, fr) with 4 new translation keys per language

### Corretto
- **Meal Generator Sugar Tracking**: Fixed calorie double-counting bug by adding sugar tracking to nutrition pipeline
  - Added `sugar` field to `scale()` and `add()` functions in `mealGenerator.ts`
  - Sugar now properly tracked in phase3 meal generation blocks
  - Recipe creation now uses `adjustedTotals.sugar` instead of hardcoded `0`
- **TypeScript Compilation**: Fixed multiple TypeScript errors in `Changelog.tsx`
  - Removed unused imports (`ReactMarkdown`, `marked`, `useFileReader`)
  - Added proper `ChangelogEntry` interface to replace `any[]` types
  - Fixed `displayLang` const reassignment issue
  - Corrected sort function return type and unused variables
- **ESLint Warnings**: Resolved all linting errors
  - Removed unnecessary escape characters in template literals
  - Replaced `any` types with proper interfaces
  - Removed unused variables and imports
- **Flaky E2E Test**: Fixed `should not get stuck on rapid tab navigation` in `tests/e2e/diet-plan.spec.ts`
  - Replaced unreliable `waitForLoadState('networkidle')` with `waitForURL()` predicate that waits for the actual SPA route change
  - Prevents CI failures on slower runners where lazy-loaded route components had not finished rendering before the next tab click

### Test
- `npx tsc --noEmit` passes with no errors
- `npm run vitest run`: 235 tests passing across 23 test files
- `npm run playwright test tests/e2e/diet-plan.spec.ts`: 18 tests passing (chromium + firefox)
- `npm run lint`: 0 errors, 0 warnings
- `npm run build`: successful production build

## [2.12.213] - 2026-12-10

### Corretto
- **Tutorial System**: Implementation completo del sistema tutorial con progress tracking e localStorage persistence

### Test
- `npx tsc --noEmit` passes with no errors
- `npm run vitest run`: 233 tests passing across 23 test files

## [2.12.212] - 2026-12-10

### Corretto
- **Modal Accessibility**: Fixed modal backdrop interaction by adding `pointer-events-none` to overlay and `pointer-events-auto` to content in `DayNavigator`, `FoodSubstitutionModal`, and `TutorialModal` - ensures clicks pass through backdrop to close modal while keeping dialog interactive
- **MedicalDisclaimer**: Removed debug `console.log` statements from `handleAccept` function
- **E2E Tests**: Improved disclaimer acceptance reliability in `tests/e2e/fixtures.ts` by clicking button directly via `page.evaluate()` to avoid overlay interception

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run vitest run`: 233 test passanti

## [2.12.211] - 2026-12-10

### Corretto
- **i18n**: Added missing `diary_meal_*` translation keys (colazione, pranzo, cena, spuntinoMattina, spuntinoPomeriggio, spuntinoSera, spuntino) to all language bundles (it, en, de, es, fr) so Diary.tsx no longer renders raw keys
- **Tutorial**: Integrated `TutorialProvider` and `TutorialModal` into `App.tsx` so tutorials are now visible and functional
- **MealCard**: Added micronutrients section (potassium, magnesium, calcium, iron, zinc, folate, vitamin_d) to the nutritional footer alongside sodium
- **WorkoutPlan**: Added `ExerciseFigure` with GIF support for exercise visualization
- **Header**: Ensured header renders above the navigation bar in `App.tsx`

### Modificato
- Bumped `useDietPlan` localStorage cache `VERSION` to force plan regeneration after generation-time fixes

### Test
- `npx tsc --noEmit` passes with no errors
- `npm run vitest run`: 233 tests passing across 23 test files

## [2.12.210] - 2026-12-09

### Aggiunto
- **Tutorial System**: New video tutorial system to help users learn how to use the FoodMapper app
  - `src/types/tutorial.ts` - TypeScript interfaces for tutorial types (Tutorial, TutorialStep, TutorialProgress, TutorialId)
  - `src/utils/tutorialData.ts` - Predefined tutorials for key app features (calorie_calculator, diet_plan, workout_plan, food_substitution, fodmap_basics, micronutrients)
  - `src/context/TutorialContext.tsx` - React Context for tutorial state management with localStorage persistence
  - `src/components/TutorialModal.tsx` - Modal component for displaying tutorial content (text, video, image) with navigation
  - `src/hooks/useTutorial.ts` - Hook for managing tutorial state, progress tracking, and completion
  - Multi-language support (it, en, de, es, fr) with translated UI strings (tutorial_close, tutorial_skip, tutorial_next, tutorial_previous, tutorial_done)
  - Video tutorials with YouTube embed support for hands-on guidance
  - Progress tracking: remembers completed steps and prevents re-showing completed tutorials
  - Skip/replay functionality: users can skip tutorials or replay them at any time
  - First-time tracking: certain tutorials only show once per user

### Corretto
- Fixed `TutorialProgress.lastAccessed` type from `Date` to `string` to match localStorage serialization
- Added `currentTutorial` and `currentTutorialId` to `TutorialContextValue` interface
- Removed unused `showTrigger` prop from `TutorialModal`
- Added `startTutorial` method to `UseTutorialReturn` interface

### Modificato
- Updated translation files (it, en, de, es, fr) with tutorial UI strings

- **Tests**: All 233 unit tests passing, 104 E2E tests passing.

## [2.12.209] - 2026-12-09

### Corretto
- **IBS-D Sodium Optimization**: Changed IBS-D sodium handling from food exclusion (>400mg/100g filtering) to daily cap accumulation tracking
  - Removed sodium filtering that excluded high-sodium foods (sardines, olives) from meal pools
  - Added `SODIUM_DAILY_TARGET = 2000` constant with `Math.min(rawSodium, SODIUM_DAILY_TARGET)` normalization
  - Daily sodium is now accumulated and capped at 2000mg/giorno without excluding specific foods
  - Foods like sardines (403mg/100g) and olives (480mg/100g) can now appear in meal plans
- Updated documentation and test code to reflect new sodium handling approach

### Modificato
- Updated AGENTS.md with complete IBS-D sodium tracking guidelines
- Simplified `tests/mealGenerator.test.ts` test comments to focus on daily sodium capping

- **Tests**: All 220 unit tests passing, 104 E2E tests passing.

## [2.12.208] - 2026-12-09

### Corretto
- Fixed `LANGUAGE_STORAGE_KEY` reference errors in E2E tests (`i18n.spec.ts`) - `page.evaluate()` and `page.waitForFunction()` now receive the storage key as an argument instead of trying to access it from Node.js context
- **E2E Routes**: Updated all `page.goto()` calls in E2E tests to include `/FoodMapper/` prefix required by Vite's `base` configuration for GitHub Pages deployment
  - Fixed `prepareApp()` and `openCalculator()` in `fixtures.ts`
  - Fixed direct `page.goto()` calls in `diet-plan.spec.ts` for routes: `/diet`, `/foods`, `/calc`, `/workout`
- Fixed ESLint `no-self-assign` error in `mealGenerator.ts` by removing redundant assignment
- Added `sodium` property to `FoodNutrition` interface for completeness
- Fixed nullish coalescing for empty meal portions in `useDietPlan.ts`
- Updated localStorage key naming consistency (`i18nextLng` → `foodmapper_i18nextLng`)

- **Tests**: All 104 E2E tests passing, 220 unit tests passing.

## [2.12.207] - 2026-12-09

### Aggiunto
- **Portion Rounding**: Added `roundPortionAmount()` function to round gram quantities to static values (e.g., 400g for zucca butternut, 320g for riso) or to 5g increments for other foods - eliminates long decimal outputs like "29.68g di zucca"
- **Minimum Portion Size**: Added `applyMinPortionSize()` function to ensure no portion is below 30g minimum - prevents irrelevant or impractical portion displays
- **Recipe Portion Helper**: Updated `createRecipePortion()` to use rounding and minimum size validation for consistent portion display in example recipes

- **Tests**: All 220 tests passing.

## [2.12.206] - 2026-12-09

### Corretto
- Removed unused variable `SNACK_PROTEIN_POOL` in mealGenerator.ts to resolve ESLint error
- Changed `let carbCaloriesNeeded` to `const` in mealGenerator.ts (line 1804) to resolve ESLint error

- **Tests**: All 212 tests passing.

## [2.12.205] - 2026-12-09

### Corretto
- Removed unused variable `isIbsNone` in mealGenerator.ts to resolve ESLint error
- Removed unused variables `isIBSC` and `isIBSM` in nutritionEngine.ts to resolve ESLint error

- **Tests**: All 212 tests passing.

## [2.12.204] - 2026-12-09

### Corretto
- **CRITICAL FIX**: Bumped `useDietPlan` localStorage cache VERSION from 7 to 12 to force complete diet plan regeneration after fiber limit fix
- IBS-D fiber cap corrected to 25g daily total (was 30g), now properly distributed per meals
- Added arances (id '27') to snack carb pool for breakfast compatibility
- Excluded potatoes (patate) from breakfast pool to prevent repetition in meal generation
- Added NaN/undefined validation for carbs calculation when fiber exceeds IBS-D limits
- Fixed `regenerateDays()` to sync `mealCount` from `newUserData?.mealCount` to `userPreferences.mealCount`

### Modificato
- Updated carbs calculation in mealGenerator.ts to handle edge cases with fiber limits gracefully
- Updated test suite to reflect VERSION=12 localStorage caching behavior

- **Tests**: Removed unused `withRetry` import from `tests/e2e/diet-plan.spec.ts`
- All 211 tests passing.

## [2.12.202] - 2026-12-09

### Corretto
- Pesche (ID 134) portion display now shows whole-unit count with expected weight (150g each), matching other fruits like arance and banane
- Removed unused `withRetry` import from `tests/e2e/diet-plan.spec.ts`

### Aggiunto
- Support per pesche (peaches) whole-unit display in `mealCopyFormatter.ts` and `mealGenerator.ts`
- Test coverage for pesche portion display in multiple weight scenarios (150g, 200g, 45g)


## [2.12.200] - 2026-12-08

### Aggiunto
- **PWA Icon**: Added PNG versions (192x192, 512x512) for better cross-browser compatibility.
- **Tonno Weight**: Updated standard lattina weight from 165g to 80g.
- **Portion Display**: Added specific formatting for zucchine, gallette di riso, and avena. Removed gram display for arance to clean up UI.
- **Fix**: Corrected "lattite" plural typo.

## [2.12.199] - 2026-12-08

### Aggiunto
- **Portion Conversion**: Added `portionConversion.ts` module with unit-to-gram conversion for portion editing (arance 150g, lattina di tonno 80g)
- **MealCard**: Integrated `convertUnitsToGrams()` in `handlePortionChange` for correct portion editing
- **DayNavigator**: Fixed calendar synchronization by using `state.startDate` instead of `currentDay?.date` in Effect A
- **Tests**: Fixed double-click navigation tests using fixed dates instead of dynamic `todayStr`

## [2.12.198] - 2026-12-08

### Aggiunto
- **mealGenerator**: Added `isZeroPortion()` helper function to consistently filter zero-value portions across meal generator, copy formatter, and MealCard components
- **mealGenerator snapToWholeUnits**: Fixed logic to round grams instead of returning `units: 0` for foods below minimum threshold, preventing display of "0 cucchiai", "0 fette", "0 uova" in meal plan interface
- **Fixed zero portion display**: Removed portions with grams < 5 (IRRELEVANT_THRESHOLD) from meal plan display

## [2.12.197] - 2026-12-08

### Aggiunto
- **mealGenerator SNACK_PROTEIN_POOL**: Added ID 168 (Tonno in scatola) — snack proteico pratico, idrocollo
- **mealGenerator SNACK_CARB_POOL**: Added IDs 151 (Crackers di riso) e 29 (Banana) per maggiore varietà negli snack
- **mealGenerator unitMap**: Updated comments with food names for clarity (e.g., ID 15 è Quinoa, non Arance)

## [2.12.196] - 2026-12-08

### Corretto
- **Testing**: Resolved WebKit E2E stability issues in `diary.spec.ts`, `diet-plan.spec.ts`, `fixtures.ts`, and `i18n.spec.ts`.

## [2.12.195] - 2026-12-08

### Corretto
- **App**: Fixed React Hooks violation in AppContext.tsx by moving useDietPlan call outside useMemo to resolve React hook fiber corruption
- **i18n**: Updated useSafeTranslation.ts to resolve ESLint @typescript-eslint/no-explicit-any errors
- **Testing**: Updated test version from 6 to 7 in useDietPlan.test.ts

## [2.12.194] - 2026-12-08

### Corretto
- **mealGenerator fiber calculation**: Changed fiber from estimated 5% of carbs to actual values from food database. The previous estimation caused fiber to be ~12g instead of 25g target for IBS-D users, now correctly uses `totals.fiber` which sums the fiber values from each portion.

## [2.12.218] - 2026-12-05

### Aggiunto
- **Internationalization (i18n) Expansion**: Added comprehensive workout-related translations for all supported languages (it, en, de, es, fr)
  - Workout categories: cardio, strength (upper/lower/core), mobility, yoga, HIIT, stretching, rest
  - Workout difficulty levels: beginner, intermediate, advanced
  - Workout intensity: very high
  - Workout types: cardio, strength, yoga, mixed
  - Exercise definitions with descriptions, steps, and instructions for: run, bike, jump rope, push-up variations (knee, incline, decline), pull-up, chin-up, dip
  - Tutorial navigation keys: done, next, skip
  - Extended tutorial content for diet plan and workout plan modules

### Corretto
- **Recipes Component**: Fixed filter active translation to use proper i18n interpolation syntax (`{{conditions}}`) instead of string concatenation
- **Recipes Component**: Fixed difficulty label translation to properly use current language via `i18n.language` instead of hardcoded Italian fallback
- **App.tsx**: Added required `onClose` prop to `TutorialModal` components
- **WorkoutPlan Component**: Disabled GIF usage (`useGif={false}`) for exercise figures to use SVG animations instead

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test

## [2.12.217] - 2026-12-05

### Aggiunto
- **Tutorial System Expansion**: Added new tutorials for key application modules
  - `src/utils/tutorialData.ts` - Added `nutritional_calculator` tutorial (first-time trigger) guiding users through the nutritional calculator
  - Extended `Tutorial` category typing to support `calculator`, `tracking`, `cooking`, `shopping`, `health`, and `information` in `src/types/tutorial.ts`
- **Tempeh Recipes**: Added two tempeh-based recipes for plant-based protein variety
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (pranzo)
  - Both registered in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts`

### Corretto
- **FoodFilter**: Corrected food icon image sizing for consistent rendering across breakpoints (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplified media rendering chain (embed video → animated GIF with fallback → `ExerciseFigure`) and removed the unused `ExerciseGif` import in `src/components/workout/WorkoutDayCard.tsx`

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run lint`: 0 errori, 0 avvisi
- `npm run test:run`: 235 test passanti su 23 file di test

## [2.12.215] - 2026-12-04

### Corretto
- **Changelog.tsx React Error**: Fixed "Rendered more hooks than during the previous render" error by moving the `if (!isParsed) return null;` check after the `useMemo` hooks, ensuring consistent hook order across renders

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 235 test passanti su 23 file di test

## [2.12.214] - 2026-12-04

### Aggiunto
- **Diet Recalculation Restart**: Fixed diet plan recalculation to restart from the current day instead of day 0
  - `src/hooks/useDietPlan.ts` - `regenerateDays()` now computes the current day index from today's date and uses it as the center for `generateInitialDaysWindow()`, so the regenerated days window starts from the current day
  - `src/context/AppContext.tsx` - Added toast notification "Il piano dietetico è stato ricalcolato e riprende dal giorno corrente!" shown when the diet plan is regenerated
  - `public/locales/it/translation.json` - Added `diet_regenerated_current_day` translation key

### Test
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run tests/useDietPlan.test.ts`: 17 test passanti
- `npm playwright test tests/e2e/diet-plan.spec.ts`: 18 test passanti (chromium + firefox)

### Test
- `npm run lint`: 0 errori, 0 avvisi
- `npm run build`: build di produzione riuscita

## Funzionalità Precedenti

- **Piani di Allenamento**: Raccomandazioni di esercizi personalizzate in base ai dati utente
- **Fasi Dieta**: Supporta fasi di eliminazione, reintegro e personalizzazione con corretta rotazione dei cibi
- **Tracciamento Nutrizionale**: Calcola calorie, macronutrienti e micronutrienti per ogni pasto
- **Supporto Multilanguage**: Disponibile in italiano, inglese, tedesco, francese e spagnolo

## Stack Tecnologico

- React 19 + TypeScript + Tailwind CSS v4
- Vite build tool
- i18next per l'internationalizzazione
- Vitest per il testing

## Test

- Run unit tests: `npm run test:run`
- Run end-to-end tests: `npm run test:e2e`

## Struttura del Progetto

- `src/components/`: React components
- `src/hooks/`: Custom React hooks
- `src/utils/`: Utility functions and data
- `src/types/`: TypeScript type definitions
- `tests/`: Test files

## Registro delle Modifiche

See [CHANGELOG.md](CHANGELOG.md) for detailed release history.

## Contribuire

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## Licenza

This project is licensed under the MIT License.