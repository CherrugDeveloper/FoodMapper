# TODO - Workout UI Refactor

## Compito Principale
Modificare l'interfaccia del piano di allenamento per: rimuovere credit GIF da ciascun esercizio, creare interfaccia unificata, implementare modale dettagli, aggiungere hint all'utente, gestire il display "giorno corrente", e verificare l'integrità GIF/esercizi.

---

## Fasi di Implementazione

### ✅ FASE 1: Creazione Componente Modale Esercizio
- [ ] Creare file `src/components/workout/ExerciseDetailModal.tsx`
- [ ] Implementare interfaccia modale con backdrop scuro
- [ ] Visualizzare GIF grande (iframe/video o immagine)
- [ ] Sezione descrizione/introduzione
- [ ] Lista passi istruttivi
- [ ] Pulsante chiusura e gestione ESC/click fuori

### ✅ FASE 2: Aggiornamento exerciseGifHelpers.ts
- [ ] Aggiungere URL GIF per "alternate_lateral_pulldown" (ID: "0007")
- [ ] Verificare se sono necessari altri URL GIF mancanti
- [ ] Popolare la mappa con formati corretti

### ✅ FASE 3: Refactoring WorkoutDayCard.tsx
- [ ] Rimuovere `getExerciseAttribution` da ogni esercizio
- [ ] Creare interfaccia unificata per elenco esercizi
- [ ] Aggiungere `onClick` per aprire modale
- [ ] Aggiungere hint hover "Clicca per vedere dettagli"
- [ ] Gestire entrambi i casi: singolo e multiplo esercizi
- [ ] Integrare `ExerciseDetailModal`

### ✅ FASE 4: Aggiornamento WorkoutPlan.tsx
- [ ] Aggiungere credit unico "Esercizi GIF/Video" nel footer
- [ ] Rimuovere o nascondere "giorno corrente: x/7" quando tutti i giorni sono visibili
- [ ] Passare funzione `onExerciseClick` al WorkoutDayCard

### ✅ FASE 5: Aggiunta Chiavi Traduzione
- [ ] Aggiungere chiave `workout_exercise_click_hint` in tutte le lingue (it, en, es, de, fr)
- [ ] Aggiungere/rivedere chiave `workout_image_attribution` nel footer

### ✅ FASE 6: Testing e Verifica
- [ ] Verificare che il modale si apri chiude correttamente
- [ ] Testare con esercizi senza GIF (fallback SVG)
- [ ] Verificare traduzioni in tutte le lingue
- [ ] Testare responsive design
- [ ] Eseguire `npm run build` per verifica TypeScript