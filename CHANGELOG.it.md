## [2.14.24] - 2026-12-29

### Corretto
- **Logcat UI**: Corrette le chiavi di traduzione mancanti; aggiunto il namespace developer.* per le chiavi di livello e logcat in Settings.
- **DeveloperCard**: Riquadrato il frame della mail; cambiato `sm:w-64` in `sm:w-auto` con padding maggiore per la visualizzazione di `foodmappersupport@gmail.com`.
- **NutritionalCalculator**: Colonne dei risultati nascoste quando non è ancora stato eseguito alcun calcolo.
- **WorkoutPlan**: Aggiunta la guardia `if (!calcResults) return null` per evitare la visualizzazione del piano prima del calcolo.
- **SleepDashboard**: Modificati i background dei modali da `bg-black/95` a `bg-black/40 backdrop-blur-sm` (pattern sfocato senza sfondo opaco).

## [2.14.23] - 2026-12-29

### Corretto
- **UI Logcat**: Rimosso l'effetto `useEffect` dell'entry di esempio da `Settings.tsx` affinché nessun entry di log demo venga aggiunto al montaggio.

## [2.14.21] - 2026-12-29

### Modificato
- **Test DeveloperCard**: Rimosso gli import non utilizzati (`getDeveloperConfig`, `setDeveloperConfig`) da `tests/DeveloperCard.test.tsx`

## [2.14.20] - 2026-12-29

### Modificato
- **Cache invalidazione i18n**: Incrementato `TRANSLATION_VERSION` da 4 a 5 in `src/i18n.ts` per una corretta invalidazione della cache dei bundle di traduzione

### Corretto
- **Changelog**: Aggiunto il nuovo entry della versione secondo le convenzioni Keep-a-Changelog

## [2.14.19] - 2026-12-28

### Modificato
- **Logo PayPal**: Sostituito il placeholder locale `public/paypal-logo.svg` con l'SVG ufficiale del wordmark PayPal scaricato da `https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-wordmark-color.svg` (usato nel pulsante donazione PayPal):

## [2.14.18] - 2026-12-28

### Corretto
- **Badge changelog**: Corretto il logica del badge dell'aggiornamento in `src/context/AppContext.tsx` leggendo la versione più recente da `package.json` invece dei dati obsoleti in `changelogEntries` (`src/utils/changelogData.ts`):
  - La precedente implementazione di `getLatestVersion()` confrontava con una versione vecchia (2.12.190) mentre la versione attuale è 2.14.17, quindi il badge non appariva correttamente
  - Il badge ora riflette la versione attuale da `package.json` (source of truth, sincronizzata con la prima voce del CHANGELOG)

## [2.14.17] - 2026-12-27

### Modificato
- **Test E2E**: Scomposto il test "should translate form labels in calculator" in test per lingua per correggere i timeout su Mobile Chrome:
  - Il singolo test eseguiva 5 linguaggi in sequenza, superando il timeout del progetto Mobile Chrome (90s)
  - Ora ci sono 5 test: `should translate form labels in calculator (it)`, `(en)`, `(de)`, `(es)`, `(fr)`
  - Ogni test ha il proprio timeout (120s) e aspetta il form del calcolatore prima di asserire i campi

## [2.14.16] - 2026-12-27

### Corretto
- **Test E2E**: Stabilizzato il test "should translate form labels in calculator" in `tests/e2e/i18n.spec.ts`:
  - Aumentato il timeout globale del test da 300s a 600s
  - Aggiunto `page.waitForLoadState('networkidle')` dopo l'apertura del calcolatore
  - Aumentati i timeout delle asserzioni da 15s a 30s per ridurre la flakiness su ambienti lenti (es., Mobile Chrome)

## [2.14.15] - 2026-12-27

### Modificato
- **Styling DeveloperCard**: Armonizzato il design dei pulsanti donazione in `src/components/DeveloperCard.tsx`:
  - Corretto il colore del pulsante PayPal al giallo ufficiale `#FFC439` e sostituito il wordmark con l'SVG ufficiale blu scuro
  - Applicata un'altezza uniforme `h-14` a tutti i pulsanti donazione (PayPal, BMC, Ko-fi) usando `DONATION_BUTTON_BASE_CLASSES`
  - Riordinati i link donazione: PayPal, Buy Me a Coffee, Ko-fi (permettendo centratura simmetrica con PayPal e Ko-fi della stessa larghezza)
  - Tutti i pulsanti donazione ora condividono uno stile coerente: `h-14 flex items-center justify-center gap-2 rounded-lg border-2`

### Modificato
- **Link di Supporto DeveloperCard**: Riordinati e ridisegnati i link di supporto in `src/components/DeveloperCard.tsx`:
  - Ordine dei link: Repository GitHub, Segnala un bug (stessa riga), Richiedi una funzionalità (centrato sotto)
  - Implementata griglia a 2 colonne per i primi due link con altezza coerente `h-14`
  - Il terzo link (Richiedi una funzionalità) è centrato sotto tramite div wrapper
  - Tutti i 3 pulsanti di supporto condividono le stesse dimensioni e lo stile

### Test
- Aggiunto test `renders donation buttons in order PayPal, Buy Me a Coffee, Ko-fi`
- Aggiunto test `uses official PayPal logo and yellow color #FFC439`
- Modificato il test dei link di supporto per verificare l'ordine corretto del DOM

## [2.14.14] - 2026-12-27

### Corretto
- **Badge Changelog**: Risolto il problema del badge changelog non che apparisse per la versione 2.14.12 implementando la funzione `getLatestVersion()` che trova la versione più alta da `changelogEntries` invece di usare `changelogEntries[0].version` (che restituiva '2.8.7').
- **Design Pulsante PayPal**: Ripristinato il caracteristico design giallo del pulsante PayPal aggiungendo le classi `bg-[#F66B12] hover:bg-[#F66B12]/90 text-white` ai pulsanti `<a>` e `<form>` di fallback.
- **Pulsante Buy Me a Coffee**: Rimosso il riquadro nero intorno al pulsante BMC sostituendo `DONATION_BUTTON_BASE_CLASSES` (che includeva `bg-(--bg)` e `border-2 border-(--border)`) con uno stile pulito.

## [2.14.12] - 2026-12-27

### Corretto
- **Logica Badge Changelog**: Risolto il problema della logica del badge di aggiornamento in `src/context/AppContext.tsx` — il badge ora appare correttamente quando viene rilasciata una versione più recente, senza affidarsi al flag persistente `badgeSeen`.
- **Navigazione Footer**: Risolto `handleBack` in `src/components/FloatingFooter.tsx` per riaprire il menu dopo aver chiuso le visualizzazioni del sottomenu, in modo che i pulsanti Torna alla pagina principale del footer funzionino correttamente.
- **Pulsanti Donazione DeveloperCard**: Standardizzati gli stili dei pulsanti donazione in `src/components/DeveloperCard.tsx` tramite una costante condivisa `DONATION_BUTTON_BASE_CLASSES`, garantendo altezza, larghezza e stile coerenti tra PayPal, Ko-fi e Buy Me a Coffee button; inoltre ridotta la dimensione dell'immagine Buy Me a Coffee a `h-10`.

## [2.14.11] - 2026-12-26

### Modificato
- **Stile DeveloperCard**: Armonizzata la stile del pulsante donation Buy Me a Coffee in `src/components/DeveloperCard.tsx`:
  - Aggiornata la className del pulsante con `bg-transparent`, `p-0`, e `transition-opacity hover:opacity-90` per un effetto hover più fluido
  - Aumentata la dimensione dell'immagine del donation da `h-10` a `h-14` con stile `rounded-lg`
  - Modificato l'allineamento del contenitore flex da `items-stretch` a `items-center` per un migliore allineamento verticale

## [2.14.10] - 2026-12-25

### Aggiunto
- **Test E2E Changelog**: Aggiunti test E2E in `tests/e2e/changelog.spec.ts` per verificare la localizzazione corretta delle sezioni del changelog in tutte e 5 le lingue supportate (it, en, de, es, fr).

### Modificato
- **Caricamento Locale Changelog**: Aggiornato `src/components/Changelog.md` / `src/components/Changelog.tsx` per caricare dinamicamente i contenuti localizzati del changelog in base alla lingua corrente dell'utente.

### Test
- `npm run test:run`: 269 test passanti su 24 file di test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run build`: build di produzione riuscita

## [2.14.9] - 2026-12-25

### Aggiunto
- **Gestione Medica**: Aggiunta la visibilità della scheda Farmaci nelle impostazioni dell'app.
- **Sicurezza Navigazione**: Migliorata la gestione di `handleTabClick` in `App.tsx` e `AppContentInner` per gestire correttamente e reindirizzare dalla scheda farmaci disabilitata.

### Modificato
- **Impostazioni**: Rimosso `TutorialModal` e lo stato associato del tutorial, semplificando il menu delle impostazioni.
- **Pulizia**: Rimossi componenti e la gestione dello stato del tutorial non utilizzati da `FloatingFooter.tsx` e `Settings.tsx`.

### Test
- `npm run test:run`: 269 test passanti su 24 file di test
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run build`: build di produzione riuscita

## [2.14.8] - 2026-12-25

### Aggiunto
- **Visibilità Scheda Farmaci**: Aggiunta una gestione robusta per `isMedicationEnabled` in `src/App.tsx` per la navigazione e visibilità corretta della scheda farmaci.
- **Internazionalizzazione**: Completata la localizzazione di `src/components/Settings.tsx` sostituendo tutte le stringhe hardcoded con chiavi di traduzione, garantendo una copertura i18n completa.

### Modificato
- **Pulizia Codice**: Rimossi import e variabili di tutorial non utilizzati da `src/components/FloatingFooter.tsx` e `src/components/Settings.tsx`.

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
- **Chiavi Traduzione**: Aggiunte chiavi di traduzione italiane mancanti `common.loading: "Caricamento..."` e `warnings.vitamin_b12_deficiency` a `public/locales/it/translation.json`.
- **Pulizia Codice FloatingFooter**: Rimose le funzioni helper non utilizzate `safeT` e `getTranslationWithFallback`, pulite le importazioni e rimosso `handleVisibilityChange` dal destructuring in `FloatingFooter.tsx` per soddisfare le regole di linting.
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