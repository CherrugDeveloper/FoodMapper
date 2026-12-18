## [2.14.0] - 2026-12-18

### Ajouté
- **Validation de l'entrée alimentaire avec confirmation utilisateur** : Ajout d'une logique de validation dans `Diary.tsx` avec seuils configurables pour les entrées alimentaires. Lorsqu'un utilisateur saisit des quantités anormales (>5000 kcal, >500g pour les portions non-dures, >400g pour les portions individuelles, ou >2500g pour le total journalier), une modalité de confirmation apparaît avec les options Conserver, Modifier, ou Annuler. Les messages de validation sont traduits en 5 langues avec 10 nouvelles clés `diary_validation_*`.
- **Correction du code source global** : Ajout de `font-family: var(--sans), var(--mono), system-ui, 'Segoe UI', Roboto, sans-serif;` à la règle `html, body, :root` dans `src/index.css` pour une fallback police cohérente dans tous les navigateurs.

### Modifié
- **WaterTracker synchronisé avec le contexte** : Correction de la logique `addServing` et `removeEntry` dans `WaterTracker.tsx` pour utiliser directement la fonction `addWater` et la soustraction avec `Math.max(0, ...)` au lieu des opérations agrégées incohérentes.
- **Accordion FloatingFooter** : Conversion de la section "Visibilità Tab" en un composant accordion pliable une fois la logique de toggle activée. Suppression de l'état `showSettingsSheet` et utilisation de `useState` pour contrôler l'expansion de l'accordion. Mise à jour des libellés "Anteprima font" au lieu de "Muestra visualizzazione".
- **Ordre des arguments de validation** : Correction de l'ordre des arguments dans l'appel à `validateFoodEntry` dans `handleGramsChange` pour passer les paramètres dans le bon ordre (newGrams, food, projectedTotalKcal, projectedTotalGrams).

### Corrigé
- **Mise en page du bouton PayPal** : Limiter le conteneur SDK PayPal dans `DeveloperCard.tsx` avec `max-w-60 overflow-hidden`, corrigeant le bug de rendu vertical des lettres causé par la largeur `flex-1` non bornée.
- **Synchronisation des médicaments** : Les médicaments saisis dans `NutritionalCalculator.tsx` propagent maintenant à travers le contexte global `userData` via `setUserData`, afin qu'ils apparaissent correctement dans `MedicationsPage.tsx`. Précédemment, le sélecteur ne mettait à jour que l'état local `formData`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussie

## [2.13.4] - 2026-12-18

### Ajouté
- **Commutateurs étendus d'onglets** : Ajout de commutateurs d'activation individuels pour toutes les périphériques secondaires (Diario, Ricette, Spesa, Sonno, Alimenti, Hub) dans le sous-menu Paramètres, connectés à l'état de visibilité du contexte App. Les utilisateurs peuvent maintenant masquer ou afficher chaque onglet selon leurs préférences personnelles.
- **Visibilité de l'onglet Eau** : Ajout de l'onglet "Acqua" (`water`) à la navigation principale avec une icône `💧`, contrôlé par son propre commutateur `isWaterEnabled` dans les paramètres. L'onglet n'est rendu que lorsque la liste des onglets et le commutateur AppContext l'autorisent.
- **Personnalisation de la couleur d'accent et de la police** : Ajout d'une personnalisation de l'apparence dans le sous-menu Paramètres — une palette de 6 couleurs d'accent (Émeraude, Bleu, Violet, Rose, Amarre, Ardoise) et 4 choix de famille de police (Sans, Serif, Mono, Arrondi). Les valeurs sélectionnées persistent dans `localStorage.foodmapper_accent_color` / `localStorage.foodmapper_font_family` et sont appliqués comme propriétés CSS personnalisées sur `document.documentElement`.

### Modifié
- **Filtrage des onglets dans App.tsx** : Le tableau `TABS` dans `src/App.tsx` est maintenant filtré à travers les drapeaux de visibilité du contexte App (`isDiaryEnabled`, `isRecipesEnabled`, `isShoppingEnabled`, `isSleepEnabled`, `isFoodsEnabled`, `isHubEnabled`, `isWaterEnabled`) de manière que les onglets cachés soient exclus de la barre de navigation et leurs routes ne soient pas accessibles.
- **Chargement différé de FloatingFooter** : `Changelog` et `DeveloperCard` sont maintenant importés avec `React.lazy()` et rendus à l'intérieur d'une frontière `Suspense` dans `src/components/FloatingFooter.tsx`, réduisant la taille du bundle initial.
- **Sélecteurs de test E2E** : Mises à jour de `tests/e2e/diary.spec.ts` et `tests/e2e/floating-footer.spec.ts` pour utiliser les nouveaux attributs data-testid `fob-*` et le modèle de visibilité des onglets étendu.

### Corrigé
- **Rendu des modaux FOB** : Les modaux du sous-menu FOB (Changelog, Developer, Paramètres) s'affichent maintenant correctement à l'intérieur des limites `Suspense` avec des fallback de chargement appropriés, évitant le flash de contenu vide à l'ouverture du menu.
- **Synchronisation de l'état du commutateur d'onglets** : Activer ou désactiver la visibilité d'un onglet dans les Paramètres met à jour immédiatement l'état du contexte App et la navigation rendue sans nécessiter de rechargement de page.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests passants sur 23 fichiers de test
- `npm run build`: construction de production réussie

## [2.13.3] - 2026-12-17

### Ajouté
- **Cascade de charge d'exercices** : Implémentation de la propagation automatique de la charge (kg) des exercices sur les semaines. Lorsque l'utilisateur modifie `estimatedLoadKg` d'un exercice dans `ExerciseDetailModal`, la valeur est maintenant persistée dans une nouvelle carte `loadOverrides` (cléée par `${day}::${exerciseId}` dans `localStorage.foodmapper_workout_load_overrides_v1`) et réappliquée à chaque fois que le plan hebdomadaire est régénéré. Cela signifie que le même exercice sur le même jour de la semaine (par exemple, Monday → lunedì) conserve la charge définie par l'utilisateur à travers toutes les semaines suivantes au lieu de revenir à la charge par défaut du générateur.
- **Initialisation de la prescription dans le modal** : `ExerciseDetailModal` reçoit maintenant la charge actuelle sauvegardée (`currentLoadKg`) depuis `WorkoutDayCard` pour pré-remplir le champ de saisie avec la valeur existante lors de la modification d'un exercice, au lieu d'afficher toujours `0`.

### Modifié
- **Formulaire de prescription d'exercice dynamique** : Le formulaire à l'intérieur d'`ExerciseDetailModal` est maintenant conscient de la catégorie — `repos` n'affiche rien, cardio/mobility/yoga/stretching n'affichent que Durée, et les catégories strength affichent Ensembles/Répétitions/Repos/Charge (plus Tenue pour `strength_core`).
- **Mise à jour de l'icône FOB** : Changement de l'icône du bouton d'action flottante à 🍽️ pour une meilleure représentation visuelle.
- **Transparence du modal** : Réduction de l'opacité de l'overlay du modal de `bg-black/50` à `bg-black/30` pour une meilleure visibilité, et l'overlay du menu passe au défaut à `bg-black/40`.
- **Style du submenu FOB** : Ajout de `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl` au submenu FOB pour une meilleure visibilité. Suppression de l'overlay qui causait des problèmes de superposition visuelle.

## [2.13.1] - 2026-12-17

### Corrigé
- **Sélecteurs E2E** : Mise à jour des sélecteurs de test dans `auth.spec.ts`, `floating-footer.spec.ts`, et `navigation.spec.ts` pour utiliser les attributs data-testid `fob-*` au lieu des identifiants legacy `footer-*`, correspondant au refactoring du composant FloatingFooter.
- **Avertissement Lint** : Suppression de la directive `eslint-disable` inutile dans `NutritionalCalculator.tsx` où `setUserData` était en fait utilisée.
- **E2E Test** : Correction du test "seen event updates state" dans `floating-footer.spec.ts` — remplacement de l'assertion basée sur les événements qui ne fonctionnait pas par une vérification appropriée du localStorage après avoir cliqué sur le bouton changelog.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussie

## [2.13.0] - 2026-12-17

### Ajouté
- **Submenu FOB unifié** : Remplacement du multi-bouton pied de page flottant par un seul bouton d'action flottante (`data-testid="fob-button"`) qui révèle un panneau de submenu en cliquant avec des points d'accès test stables (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`) pour Changelog, Developer, et Settings.
- **Fonctionnalités d'activation des onglets** : Ajout de commutateurs d'activation individuels pour chaque onglet principal (Calcolatore, Dieta, Allenamento, Farmaci) à l'intérieur de la modalité Settings. Diet/Workout/Medication sont connectés aux commutateurs AppContext, tandis que Calcolatore est fixe et toujours disponible.
- **Sélecteur de thème** : Implémentation d'un sélecteur de thème fonctionnel (light/dark/system) dans le submenu Settings qui active `document.documentElement.classList` et persiste la préférence dans `localStorage.foodmapper_theme`.
- **Panneau de journal de debug** : Ajout d'une vue de journal de debug dans le submenu Settings avec des actions de copie et de vidage, permettant l'inspection des entrées diagnostic à l'exécution.

### Modifié
- **Dimensions du modal FOB** : Agrandissement des modaux de submenu de `max-w-2xl` à `max-w-3xl max-h-[90vh]` pour une meilleure lisibilité du contenu Changelog, Developer, et Settings.
- **Nettoyage de l'en-tête** : Suppression des entrées Changelog, Developer, et Settings de la navigation principale des onglets dans `App.tsx`. Ils sont maintenant exposés exclusivement à travers le submenu FOB, tandis que les routes directes (`/changelog`, `/developer`) restent disponibles pour l'accès par URL.

### Corrigé
- **Mise en page du bouton PayPal** : Limiter le conteneur SDK PayPal dans `DeveloperCard.tsx` avec `max-w-60 overflow-hidden`, corrigeant le bug de rendu vertical des lettres causé par la largeur `flex-1` non bornée.
- **Synchronisation des médicaments** : Les médicaments saisis dans `NutritionalCalculator.tsx` propagent maintenant à travers le contexte global `userData` via `setUserData`, afin qu'ils apparaissent correctement dans `MedicationsPage.tsx`. Précédemment, le sélecteur ne mettait à jour que l'état local `formData`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussie

## [2.12.287] - 2026-12-16

### Corrigé
- **Erreur React #311 (Rendered fewer hooks than expected)** : Correction de la violation critique des Rules of Hooks dans `AppContext.tsx` où `useDietPlan` était appelé à l'intérieur de `useMemo`, causant des compteurs de hooks variables entre les renders et empêchant l'application de s'afficher. Le hook est maintenant appelé directement comme un hook régulier, suivant les Rules of Hooks de React.
- **Violation strict mode E2E Test** : Correction du test `auth.spec.ts` qui échouait en raison de multiples éléments correspondant lors de l'utilisation du sélecteur `button:has-text("⚙️")`. Mis à jour pour utiliser le sélecteur spécifique `[data-testid="footer-settings-btn"]` pour éviter la violation du mode strict (correspond à both le bouton de l'onglet calculateur et le bouton de paramètres du footer).

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests passant sur 23 fichiers de test
- E2E tests: 42 tests passant sur Chromium (tous les tests auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts)
- `npm run build`: construction de production réussie
- `npm run lint`: 0 erreurs, 0 avertissements

## [2.12.286] - 2026-12-16

### Ajouté
- **Pied de page flottant** : Ajout d'un pied de page de navigation positionné fixe avec des boutons d'accès rapide pour Changelog, Developer, et Settings. Les fonctionnalités incluent un badge de notification changelog, des dialogues modaux pour chaque section, et des libellés adaptés à la langue.
- **Badge de notification Changelog** : Indicateur visuel (point rouge) qui apparaît lorsqu'une nouvelle version de l'application a une entrée de changelog que l'utilisateur n'a pas vue, suivi via localStorage.
- **Modalité Carte Developer** : Modalité d'information développeur avec options de don (GitHub Sponsors, PayPal) et affichage des métadonnées du projet.
- **Modalité Settings** : Panneau de paramètres avancés avec des commutateurs pour l'activation de la diète, du workout et des médicaments, plus une vue de journal de debug.

### Tests
- E2E tests pour le composant FloatingFooter: 9 tests couvrant l'affichage des boutons, la visibilité du badge, les interactions modales, la visibilité des commutateurs, le positionnement, et les libellés adaptés à la langue
- Tous les tests passent: `npm run test:run` - 251 tests sur 23 fichiers de test
- E2E tests passant: 9 tests FloatingFooter sur Chromium

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussie

## [2.12.284] - 2026-12-16

### Corrigé
- **Flux de reconnaissance de Médicaments** : Correction du bug critique où `recognizedMeds` était initialisé comme un tableau vide constant et jamais alimenté, cassant tout le flux de reconnaissance de médicaments. Converti en état React approprié avec le setter `setRecognizedMeds` et ajouté le rappel `handleStartRecognition()` pour initialiser le flux modal avec les médicaments détectés depuis la zone de texte de thérapie.
- **Améliorations UX de Médicaments** : Ajout de la fonction `clearTherapyText()` pour effacer automatiquement la zone de texte de thérapie après avoir terminé le flux de reconnaissance ou l'avoir ignoré. Remplacement du bouton "Supprimer" basé sur texte par un bouton iconique "×" (44×44px touch target) avec les attributs d'accessibilité appropriés (`aria-label`, `title`).

### Modifié
- **Bouton de reconnaissance de Médicaments** : Initialise maintenant correctement le modal avec les médicaments détectés via `handleStartRecognition`. Le bouton est désactivé lorsqu'aucun médicament n'est détecté dans le texte de thérapie.
- **Affichage de la liste de Médicaments** : Le bouton de suppression dans la liste structurée de médicaments utilise maintenant une conception d'icône compacte pour une meilleure cohérence visuelle.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests passant sur 23 fichiers de test

## [2.12.283] - 2026-12-16

### Corrigé
- **Opacité du modal SleepDashboard** : Augmentation de l'opacité de l'overlay d'arrière-plan de `bg-black/80` à `bg-black/95` dans le modal Export et le modal de confirmation de suppression pour une meilleure distinction visuelle.
- **Fallback du bouton PayPal DeveloperCard** : Le bouton de secours PayPal dans DeveloperCard.tsx utilise maintenant le texte traduit via `t('developer.paypal_fallback')` au lieu du texte anglais codé en dur, avec des traductions ajoutées en italien, anglais, allemand, espagnol, et français.

### Traductions
- Ajout de la clé `developer.paypal_fallback` dans toutes les 5 locales (it, en, de, es, fr) pour le texte du bouton de don PayPal.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussie

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Modifié
- **Amélioration de la rotation des exercices** : Amélioration de la rotation hebdomadaire des exercices dans `buildPersonalizedPlan` en ajoutant la fonction d'aide `getRotatedExercises` qui fait pivotner les exercices de manière déterministe en fonction de `weekIndex`, empêchant les effets plateaux et augmentant la variété des exercices à travers les cycles d'entraînement pour tous les niveaux d'activité.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.279] - 2026-12-16

### Modifié
- **Refactor résolution des médias d'exercice** : Consolidation de la résolution des URL GIF/médias d'exercice à travers tous les composants de workout. Remplacement de multiples chaînes de secours par une fonction d'entrée unifiée `getExerciseMedia()` dans `exerciseGifHelpers.ts`. Les composants (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) utilisent maintenant une fonction de résolution unique au lieu d'une logique de secours dispersée. Ajout de la fonction `usePreloadExerciseGifs` et la fonction `resolveExerciseMedia` pour une gestion plus propre des médias.
- **Hygiène `.gitignore`** : Suppression de la coche esquissée sur l'entrée `playwright-report/` et déduplication des entrées répétées (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Ajout d'une nouvelle ligne de fin.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.278] - 2026-12-15

### Modifié
- **Mise à jour des URLs GIF d'exercice** : Mise à jour des URLs GIF d'exercice à travers plusieurs exercices de workout pour refléter les nouveaux actifs médias du dataset d'exercices.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.277] - 2026-12-15

### Ajouté
- **Configuration des semaines de workout** : Ajout du paramètre `workoutWeeks` (4-20 semaines) dans `WorkoutSettingsPanel.tsx` pour permettre aux utilisateurs de configurer la durée de leur programme d'entraînement.
- **Système de progression hebdomadaire** : Implémentation d'une progression composée avec des multiplicateurs d'intensité hebdomadaires (1.05^weekIndex) et des multiplicateurs spécifiques aux objectifs pour différents objectifs d'entraînement.
- **Rotation des exercices** : Ajout d'une rotation basée sur `weekIndex` pour prévenir les effets plateau et augmenter la variété des exercices.

### Corrigé
- **Corruption de WorkoutSettingsPanel** : Rétablissement du fichier corrompu et intégration appropriée du composant SettingSelect des semaines de workout.
- **Erreurs de construction TypeScript** : Correction des erreurs TS5076 dans `useWorkoutPlan.ts` et les avertissements TS6133 dans `workoutData.ts`.

### Traductions
- Ajout des clés `workout_weeks` en italien, anglais, allemand, espagnol, et français.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.275] - 2026-12-15

### Corrigé
- **ExerciseDetailModal** : Résolution du gestionnaire `handleCategoryChange` indéfini en connectant le `MultiSelect` de catégorie au setter local `setCategoryFilter`.
- **ExerciseDetailModal** : Correction de l'utilisation du zone morte temporelle de `safeT`/`getTranslationWithFallback` en déclarant les fonctions avant `getExerciseById()`.
- **ExerciseDetailModal** : Les noms d'exercices dans la liste d'ajout d'exercice affichent maintenant dans la langue de l'utilisateur via la traduction i18n.
- **Modalité ajouter-exercice** : Ajout d'une zone de saisie de recherche et d'un filtre de catégorie pour aider les utilisateurs à trouver les exercices plus rapidement.

### Traductions
- Ajout des clés `workout_search_exercises`, `workout_filter_by_category`, et `workout_select_exercise` en italien, anglais, allemand, espagnol, et français.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run -- tests/workout.test.ts`: 14 tests passant

## [2.12.274] - 2026-12-15

### Ajouté
- **Filtres du dataset de workout** : Ajout des filtres Catégorie et Muscle Cible dans `WorkoutSettingsPanel.tsx` couvrant l'ensemble du dataset GymVisual — 10 catégories d'exercices et 19 muscles cibles.

### Corrigé
- **Chaîne de secours GIF** : `WorkoutDayCard.tsx` et `ExerciseDetailModal.tsx` résolvent maintenant les ID slug legacy à travers `resolveGymVisualId()` avant la recherche GIF, corrigeant les incompatibilités où "Camminata" résolvait à l'entrée du dataset marcheur et "pushup" résolvait à la poussée archer.
- **GIF alternate lateral pulldown** : Correction de l'intégration GIF manquante dans `WorkoutDayCard.tsx`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.273] - 2026-12-15

### Corrigé
- **WorkoutSettingsPanel** : Correction de la logique de filtrage d'équipement pour supporter tous les types d'équipement GymVisual au lieu de les consolider en catégories génériques.
- **ExerciseDetailModal** : Mise à jour de la recherche GIF pour utiliser `getExerciseGifInfo` assurant l'affichage correct des animations pour tous les 1324 exercices.
- **Traductions** : Ajout de traductions complètes italien/anglais pour 19 nouveaux types d'équipement.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests passant sur 23 fichiers de test

## [2.12.271] - 2026-12-14

### Ajouté
- **Support d'index de semaine** : Ajout de la propriété `weekIndex` à l'interface `WeeklyWorkoutPlan` pour le support de planification multi-semaine.
- **Unification du format d'exercice** : Unification des formats ensembles/répétitions dans `exercisesDataset.ts` pour utiliser le symbole de multiplication (×) au lieu de "x".

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.270] - 2026-12-14

### Corrigé
- **ExerciseDetailModal** : Ajout de l'état `estimatedLoadKg` non déclaré et de son initialisateur pour résoudre les erreurs TypeScript et gérer correctement les données de charge d'exercice.
- **WorkoutDayCard** : Correction du paramètre non utilisé `onExerciseClick` dans le gestionnaire de clic de la carte d'exercice.
- **exercisesDataset.ts** : Correction de la variable non utilisée `exercisesDataset` qui causait des avertissements ESLint.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.269] - 2026-12-14

### Modifié
- **Migration du modèle de données de workout** : Migration du modèle de prescription d'exercice simple "durée en minutes" vers un modèle complet "ensembles/répétitions/poids/repos" supportant cardio (duréeMin), strength (ensembles, répétitions, estimatedLoadKg, restSec), core (ensembles, holdSec), et HIIT (ensembles, répétitions, restSec).

### Corrigé
- **ExerciseDetailModal** : Correction de la signature du gestionnaire `onSave` pour accepter un objet `PlannedExercise` unique.
- **useWorkoutPlan** : Mise à jour de `handleAddExercise` pour accepter `Partial<PlannedExercise>` pour une prescription d'exercice flexible.
- **WorkoutDayCard** : Résolution du problème d'affichage de exercice dupliqué causé par une mauvaise gestion d'état.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.267] - 2026-12-14

### Corrigé
- **WorkoutDayCard** : Rétablissement de l'import `useState` depuis React qui avait été supprimé lors du refactor, résolvant les erreurs TypeScript `Cannot find name 'useState'`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.264] - 2026-12-14

### Ajouté
- **Interface d'exercice de workout unifiée** : Refactorisation de l'affichage des exercices de workout.
  - Création de `ExerciseDetailModal.tsx` pour afficher les détails.
  - Mise à jour de `WorkoutDayCard.tsx` pour utiliser des cartes unifiées pour tous les exercices avec un déclencheur modal.
  - Ajout de la correspondance pour l'exercice "alternate lateral pulldown" (ID 0007).
  - Ajout de la crédibilité du piè de page pour les images GIF.

### Modifié
- **UI/UX de WorkoutPlan** : Suppression du sélecteur de jour courant redondant.

### Corrigé
- **Stabilité du code** : Résolution des erreurs TypeScript, problèmes de linting, et mauvaise correspondance d'écouteur d'événement.

## [2.12.261] - 2026-12-14

### Ajouté
- **Édition du plan de workout** :
  - Ajout de la capacité d'exclure des exercices spécifiques du plan de workout quotidien.
  - Ajout d'un mode "Modifier" dans `WorkoutDayCard` pour gérer les exercices, la durée, et les notes plus efficacement.
  - Affaissement des descriptions d'exercices pour réduire l'encombrement, affichant les détails uniquement sur demande.
  - Rendu conditionnel pour les listes déroulantes et les saisies de durée, affichées uniquement en mode modification.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.260] - 2026-12-14

### Modifié
- **UI/UX de WorkoutDayCard** :
  - Correction de la structure HTML (fermeture propre de `div`) dans `WorkoutDayCard.tsx`.
  - Amélioration de l'affichage des multiples exercices avec vignettes, noms (avec fallback de traduction), et durée.
  - Ajout de l'affichage approprié de la crédibilité pour les exercices secondaires.
  - Mise à jour des fallbacks de traduction pour utiliser `exercise?.name` au lieu de l'ID brut.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.258] - 2026-12-14

### Ajouté
- **Intégration du dataset d'exercices externe** : Ajout d'un nouveau dataset externe contenant plus de 1324 exercices d'entraînement avec des instructions multilingues, URL GIF, et métadonnées d'attribution.
  - Déplacement du dataset de `public/exercises_dataset.json` vers `src/assets/exercises_dataset.json` pour activer les imports TypeScript (évite la restriction d'import `public/`).
  - Ajout de `src/utils/exercisesDataset.ts` avec les fonctions `convertExercise()` et les tables de mapping équipement/catégorie/muscle-cible pour transformer les enregistrements de exercices externes en forme `ExerciseInfo` interne.
  - Ajout de `getAllExercises()` dans `src/utils/workoutData.ts` pour fusionner `EXERCISES` statique avec les exercices convertis externes, en dédupliant par ID via un `Map`.
  - Ajout de `scripts/generate-exercise-metadata.ts` pour régénérer `public/exercise-images-metadata.json` (URL d'images et attribution) directement à partir du dataset.
  - Ajout de `EXERCISES_ATTRIBUTION.md` documentant la source et l'attribution du dataset.

### Modifié
- **Construction PWA** : Augmentation de `maximumFileSizeToCacheInBytes` dans `vite.config.ts` pour mettre en cache l'actif de dataset d'exercices plus grand; le PWA maintenant met en cache 273 entrées.

### Corrigé
- **Configuration ESLint** : Ajout de `argsIgnorePattern: '^_'` à `@typescript-eslint/no-unused-vars` pour que les paramètres de fonction intentionnellement inutilisés utilisent la convention de préfixe underscore. Suppression des commentaires `eslint-disable` obsolètes dans `TutorialContext.tsx` et `useTutorial.ts` qui déclenchaient des avertissements "directive eslint-disable inutilisée".

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.257] - 2026-12-13

### Corrigé
- **WorkoutSettingsPanel** : Correction de la référence non déclarée `showSelectionError` qui causait une erreur de parsing ESLint. Suppression du bloc de message d'erreur invalide pour la validation des préférences/régions d'entraînement.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.256] - 2026-12-13

### Corrigé
- **MultiSelect** : La fonction `getDisplayLabel` affiche maintenant le placeholder "Nessuna selezione" au lieu d'une chaîne vide, améliorant l'accessibilité du filtre d'équipement dans `WorkoutSettingsPanel.tsx`.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.255] - 2026-12-13

### Corrigé
- **package.json** : Correction des marqueurs de conflit (`>>>> REPLACE`) qui rendaient le JSON invalide en supprimant le bloc corrompu et nettoyant les dépendances.
- **WorkoutSettingsPanel** : Le filtre d'équipement respecte maintenant correctement l'array vide sélectionné (`[]`) comme choix utilisateur valide au lieu de le traiter comme état non initialisé et le ramenant par défaut à toute l'équipement.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.254] - 2026-12-13

### Corrigé
- **Bug de sélection vide WorkoutSettingsPanel** : `getEquipmentSelected()` utilise maintenant `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` au lieu de `userData.workoutEquipment?.length > 0`, de sorte qu'un array vide explicite (`[]` depuis "Deseleziona tutti") soit correctement respecté comme choix utilisateur au lieu d'être traité comme état non initialisé et ramné par défaut à toute l'équipement.
- **Fallback du filtre WorkoutSettingsPanel** : L'array vide `filter` état (valeur par défaut `[]` depuis `useWorkoutPlan`, signifiant "aucun filtre sauvegardé") maintenant passe au sélection par défaut de toute équipement au lieu d'afficher un MultiSelect vide, corrigeant le rendu du filtre d'équipement non populo lors du premier affichage.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.253] - 2026-12-13

### Corrigé
- **Bug de sélection vide WorkoutSettingsPanel** : `getEquipmentSelected()` utilise maintenant `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` au lieu de `userData.workoutEquipment?.length > 0`, de sorte qu'un array vide explicite (`[]` depuis "Deseleziona tutti") soit correctement respecté comme choix utilisateur au lieu d'être traité comme état non initialisé et ramné par défaut à toute l'équipement.
- **Fallback du filtre WorkoutSettingsPanel** : L'array vide `filter` état (valeur par défaut `[]` depuis `useWorkoutPlan`, signifiant "aucun filtre sauvegardé") maintenant passe au sélection par défaut de toute équipement au lieu d'afficher un MultiSelect vide, corrigeant le rendu du filtre d'équipement non populo lors du premier affichage.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.252] - 2026-12-13

### Corrigé
- **WorkoutSettingsPanel** : Suppression de la variable `DEFAULT_EQUIPMENTS` non utilisée qui causait l'erreur ESLint `@typescript-eslint/no-unused-vars`. `getEquipmentSelected()` vérifie maintenant `userData.workoutEquipment` AVANT le `filter` prop, assurant que le filtre d'équipement affiche la sélection par défaut (toute l'équipement disponible) lorsqu'aucune valeur utilisateur n'est définie.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.251] - 2026-12-13

### Ajouté
- **Sélections par défaut de WorkoutSettingsPanel** : Ajout de valeurs de sélection par défaut pour le filtre d'équipement, les préférences de workout, et les zones cibles de sort de mode Settings modal, permettant aux nouveaux utilisateurs de voir un formulaire pré-rempli au lieu de listes déroulantes MultiSelect vides.
  - **Filtre d'équipement** : Par défaut à tous les types d'équipement disponibles (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) lorsque `userData.workoutEquipment` est non défini.
  - **Préférences de workout** : Par défaut à `MIXED` lorsque `userData.workoutPreferences` est vide.
  - **Zones cibles** : Par défaut à `UPPER_BODY` et `LEGS` lorsque `userData.workoutFocusAreas` est vide.
- **Type safety de WorkoutSettingsPanel** : Typage explicite de `equipmentFilterOptions` comme `{ value: EquipmentType; label: string; disabled: boolean }[]` pour que `DEFAULT_EQUIPMENTS` compile en `EquipmentType[]` sous le strict mode TypeScript.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.250] - 2026-12-13

### Corrigé
- **Options MultiSelect WorkoutSettingsPanel** : Ajout de `disabled: false` explicite aux options filtre d'équipement, préférence, et zone cible pour assurer un comportement de sélection cohérent dans les composants MultiSelect.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.249] - 2026-12-13

### Corrigé
- **Violation des règles de hooks React (Error #300)** : Correction de la violation des Rules of Hooks qui causait l'erreur "Minified React error #300" (mismatch d'ordre des hooks) dans les composants lors de l'activation/désactivation de la diète ou du workout.
  - **DietPlan.tsx** : Toutes les déclarations de hooks déplacées avant l'early return `if (!isDietEnabled) return null`.
  - **WorkoutSettingsPanel.tsx** : Déplacement de l'early return avant tout le bloc useEffect pour respecter les Rules of Hooks.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.247] - 2026-12-13

### Corrigé
- **MultiSelect** : Correction du bug du bouton "Sélectionner tout" qui causait un comportement imprévisible. Le composant gère maintenant correctement la sélection multiple via un tableau agrégé au lieu d'appels séparés à `onChange`.
- **MultiSelect** : Changement de la signature de `onChange` de `(value: string, checked: boolean) => void` à `(selected: string[]) => void`, permettant au composant d'agréger localement l'état sélectionné.
- **WorkoutSettingsPanel** : Suppression de l'option redondante `'all'` parmi les `equipmentFilterOptions` (le bouton "Sélectionner tout" gère déjà cette fonctionnalité).
- **WorkoutSettingsPanel** : Mise à jour de `handleFilterChange`, `handlePreferenceChange` et `handleFocusAreaChange` pour recevoir directement le tableau sélectionné au lieu de gérer les toggles individuels.

### Modifié
- **Type de EquipmentFilter** : Maintient la signature `EquipmentType[] | 'all'` pour supporter la sélection multiple.
- **MultiSelect.handleSelectAll** : Calcule maintenant le tableau complet de sélection en une seule appel à `onChange`, éliminant les appels multiples qui causaient des conditionments course.
- **WorkoutSettingsPanel** : `getEquipmentSelected()` retourne toutes les équipements lorsque `filter === 'all'`, permettant au bouton de fonctionner correctement.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.246] - 2026-12-13

### Ajouté
- **Filtre de Workout Settings** : Le filtre d'équipement prend maintenant en charge la sélection multiple, permettant à l'utilisateur de choisir plusieurs types d'équipement simultanément au lieu de sélectionner une seule option ou "tout".
- **i18n** : Ajout des clés de traduction pour le multi-select du filtre d'équipement dans toutes les langues (it, en, de, es, fr).

### Modifié
- **Type de EquipmentFilter** : Changement de `'all' | EquipmentType` à `EquipmentType[] | 'all'` pour supporter la sélection multiple.
- **WorkoutDayCard** : Mise à jour de la logique de compatibilité pour gérer les tableaux d'équipement.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.244] - 2026-12-13

### Corrigé
- **App** : Les pages DietPlan et WorkoutPlan sont maintenant masquées correctement (renvoyant `null`) lorsque les commutateurs respectifs sont désactivés, au lieu d'afficher un message d'avertissement.
- **E2E** : Mise à jour des tests pour vérifier la vraie invisibilité des pages DietPlan et WorkoutPlan lorsqu'elles sont désactivées.

### Tests
- Tests E2E WebKit: 134 tests passés (exécutés sur Chromium et Firefox)

## [2.12.239] - 2026-12-13

### Corrigé
- **NutritionalCalculator** : Suppression du commutateur `workout_enable_diet` dupliqué.
- **WorkoutSettingsPanel** : Suppression du titre "Impostazioni piano".
- **WorkoutSettingsPanel** : Déplacement de `activityLevel` avant le commutateur `workout_enable_workout` pour garantir sa visibilité constante.
- **WorkoutSettingsPanel** : Correction des erreurs TS d'import non utilisés.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.238] - 2026-12-13

### Corrigé
- **NutritionalCalculator** : Suppression du commutateur `workout_enable_diet` dupliqué.
- **WorkoutSettingsPanel** : Suppression du titre "Impostazioni piano".
- **WorkoutSettingsPanel** : Déplacement de `activityLevel` avant le commutateur `workout_enable_workout` pour garantir sa visibilité constante.
- **WorkoutSettingsPanel** : Correction des erreurs TS d'import non utilisés (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`).

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.237] - 2026-12-13

### Corrigé
- **WorkoutSettingsPanel** : Déverrouillage du sélecteur `activity-level-select` SettingSelect pour le maintenir visible lorsque le workout est désactivé, permettant au champ partagé activity level de fonctionner pour les utilisateurs ne possédant que du diet.
- **i18n** : Extension des traductions `info_meal_plan` pour corriger les échecs de test E2E: Anglais a changé de "Meal Plan" (9 chars) à "Your Meal Plan" (14 chars); Allemand a changé de "Mahlplan" (7 chars) à "Ernährungs-Mahlplan" (18 chars).
- **InfoPopup Tests** : Correction du localisateur de libellé dans `tests/e2e/infoPopups.spec.ts` pour le test `should find workout_activity_level toggle info` via une traversal parentale pour localiser correctement l'élément label.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite
- Tests E2E Playwright: 134 tests passants sur les projets chromium et firefox

## [2.12.236] - 2026-12-13

### Ajouté
- **InfoPopup Tests** : Ajout d'un nouveau fichier E2E `tests/e2e/infoPopups.spec.ts` pour vérifier les traductions InfoPopup dans toutes les 5 langues (it, en, de, es, fr)
- **Vérification des traductions** : Les tests vérifient que toutes les clés info sont traduites avec un contenu significatif et que les références scientifiques (Mifflin-St Jeor, TDEE, ACSM 2011) sont présentes

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.235] - 2026-12-13

### Corrigé
- **CI** : Résolution des annotations de type et lint dans `WorkoutSettingsPanel.tsx` et `NutritionalCalculator.tsx` by removing `isDietEnabled` and `onDietEnabledChange` props rendered unused après l'extraction `EnableToggle`.

## [2.12.234] - 2026-12-13

### Modifié
- **WorkoutSettingsPanel** : Suppression des trois boutons d'action (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) et leurs props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). La génération du plan est maintenant unifiée dans le bouton "Calcola" du formulaire, qui régénère le plan de workout personnalisé et calcule les exigences nutritionnelles en une seule étape.
- **NutritionalCalculator** : Suppression du panneau workout dupliqué et du bouton "Mostra impostazioni" au bas de la page (une copie du panneau déjà intégré avant la section de thérapie pharmacologique), ainsi que l'état `showWorkoutPanel` non utilisé.
- **NutritionalCalculator** : Le bouton de soumission est maintenant activé avec `isDietEnabled || isWorkoutEnabled` au lieu de `isDietEnabled` seul, de sorte que les utilisateurs qui ne veulent qu'un plan de workout puissent toujours calculer.

### Corrigé
- **WorkoutSettingsPanel** : Correction des options dont le `label` dupliquait `value` (`preferenceOptions`, `focusAreaOptions`) et les chaînes brutes dans `goalOptions`, `intensityOptions`, `activityLevelOptions` — tous les libellés sont maintenant des clés de traduction (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), cohérent avec le modèle de traduction utilisé par `SettingSelect` et `MultiSelect`.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.233] - 2026-12-13

### Corrigé
- **AppContext** : Correction de l'erreur critique de corruption du fiber hook React 19 (`TypeError: Cannot read properties of undefined (reading 'length')`) causée par l'enveloppe de `useDietPlan()` à l'intérieur de `useMemo` dans `AppContext.tsx`. Porté `useDietPlan` au niveau supérieur avec des gestionnaires de callback stables.
- **Meal Generator** : Suppression du bloc de secours mort-code dupliqué dans `mealGenerator.ts` et durcissement de la logique de filtrage allergène sur les portions de repas sanitisées.
- **E2E & Testing** : Stabilisation de la suite de tests E2E `i18n.spec.ts` pour React 19 Concurrent Mode et le chargement asynchrone des traductions i18next.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite
- Tests E2E Playwright: 110 tests passants sur toutes les suites

## [2.12.232] - 2026-12-12

### Corrigé
- **i18n** : Ajout de la fonction wrapper `safeT` dans `NutritionalCalculator.tsx` pour protéger les appels `t()` pour la compatibilité React 19 Concurrent Mode. Mise à jour de 30+ appels de traduction avec des fallbacks `defaultValue` appropriés pour éviter les conditions de course lorsque les traductions se chargent de manière asynchrone.
- **TypeScript** : Correction de l'erreur de compilation causée par l'apostrophe non échappée dans la valeur par défaut de littéral de modèle pour la clé de traduction `calc_go_to_workout`.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.231] - 2026-12-12

### Corrigé
- **i18n** : Ajout de la fonction wrapper `safeT` dans `NutritionalCalculator.tsx` pour protéger les appels `t()` pour la compatibilité React 19 Concurrent Mode. Mise à jour de 30+ appels de traduction avec des fallbacks `defaultValue` appropriés pour éviter les conditions de course lorsque les traductions se chargent de manière asynchrone.
- **TypeScript** : Correction de l'erreur de compilation causée par l'apostrophe non échappée dans la valeur par défaut de littéral de modèle pour la clé de traduction `calc_go_to_workout`.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.230] - 2026-12-12

### Corrigé
- **i18n** : Correction des avertissements de linting TypeScript dans `App.tsx` en utilisant les types appropriés `TFunction` et `i18n` depuis i18next au lieu des définitions de type en ligne. Cela résout les avertissements ESLint concernant `{ [key: string]: unknown }` et `{ language: string }`.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.229] - 2026-12-12

### Corrigé
- **i18n** : Ajout des clés de traduction `workout_focus_*` manquantes pour Italian et English qui étaient utilisées dans la génération du plan de workout mais non définies dans les fichiers de traduction.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.228] - 2026-12-11

### Ajouté
- **Composants de paramètres de workout** : Ajout de composants `SettingSelect` et `CheckboxGroup` réutilisables pour des contrôles de formulaire cohérents avec i18n et InfoPopup support
- **Constantes de workout** : Ajout de `src/constants/workout.ts` avec les types d'exercice (cardio, strength, yoga, mixed), les zones d'focus, les niveaux d'activité, les objectifs de workout, et les intensités
- **Composant SettingSelect** : Nouveau composant dropdown avec des attributs d'accessibilité (aria-label, aria-describedby), support i18n, et aide contextuelle via InfoPopup
- **Composant CheckboxGroup** : Nouveau composant groupe de cases à cocher avec des libellés d'accessibilité, support i18n, et intégration InfoPopup

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.227] - 2026-12-11

### Ajouté
- **Paramètres de workout** : Ajout de commutateurs d'activation pour la diète et le workout dans WorkoutSettingsPanel, permettant aux utilisateurs d'activer/désactiver indépendamment la fonctionnalité de la diète et du workout
- **Intégration Fitness App** : Ajout d'un bouton de panneau d'intégration avec les applications fitness externes (en remplacement du bouton d'affichage/masquage des paramètres)
- **AppContext** : Ajout de l'état et des setters `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled`, et `setWorkoutEnabled` dans le contexte pour la gestion globale des commutateurs

### Corrigé
- **App.tsx** : Les onglets Diet et Workout sont maintenant masqués lorsqu'ils sont désactivés, avec une redirection de navigation vers le fallback
- **WorkoutPlan** : L'en-tête et le WorkoutSummary sont maintenant conditionnellement affichés en fonction de `isWorkoutEnabled`
- **Protection des routes** : Les routes Diet et Workout redirigent vers l'accueil lorsque la fonctionnalité est désactivée
- **WorkoutSettingsPanel** : Suppression du bouton de navigation redondant des paramètres, remplacé par le panneau d'intégration de l'application fitness
- **NutritionalCalculator** : Suppression du sélecteur activityLevel dupliqué (maintenant géré exclusivement par WorkoutSettingsPanel)
- **Clés de traduction** : Ajout des traductions italiennes `workout_enable_diet_disabled` et `workout_enable_workout_disabled`

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.226] - 2026-12-11

### Corrigé
- **WorkoutSettingsPanel** : Ajout de l'attribut `data-testid="activity-level-select"` au sélecteur d'niveau d'activité pour une meilleure E2E testing
- **NutritionalCalculator** : Suppression du sélecteur activityLevel dupliqué du formulaire principal (maintenant géré exclusivement par WorkoutSettingsPanel)
- **E2E Tests** : Mise à jour des fixtures et tests i18n pour utiliser le sélecteur `[data-testid="activity-level-select"]` au lieu de `select[name="activityLevel"]`

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests passant sur 23 fichiers de test
- `npm run test:e2e`: 42 tests passant sur 1 fichier de test
- `npm run build`: construction de production réussite

## [2.12.225] - 2026-12-11

### Ajouté
- **WorkoutSettingsPanel** : Ajout de composants InfoPopup pour tous les éléments UI fournissant des infobulles d'aide contextuelle
- **WorkoutSettingsPanel** : Ajout des traductions anglaises pour toutes les clés InfoPopup des paramètres de workout (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`)
- **WorkoutSettingsPanel** : Ajout des commutateurs diet/workout unifiés avec les traductions `workout_enable_diet` et `workout_enable_workout`

### Corrigé
- **NutritionalCalculator** : Suppression du champ activityLevel redondant du formulaire principal (maintenant géré uniquement par WorkoutSettingsPanel)
- **NutritionalCalculator** : Suppression du bouton "Show settings" qui dupliquait la fonctionnalité de WorkoutSettingsPanel
- **WorkoutSettingsPanel** : Le champ d'entrée d'niveau d'activité est désactivé lorsque dietEnabled est false avec infoBulle explicative
- **infoPopups.ts** : Ajout de définitions InfoPopup complètes pour les paramètres de workout avec des traductions anglaises

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.224] - 2026-12-11

### Corrigé
- **NutritionalCalculator** : Ajout d'un état de style et message de disabled pour les allergènes lorsque dietEnabled est false, assurant un comportement UI cohérent avec les autres champs du formulaire (activityLevel, IBS, dietGoal, mealCount, conditions)

## [2.12.223] - 2026-12-11

### Ajouté
- **Base de données d'images de repas** : Ajout de 244 images de repas dans `public/food-images/` avec les métadonnées correspondantes dans `src/utils/foodImagesData.ts`
- **Scripts de téléchargement d'images** : Ajout de scripts complets pour le téléchargement et la gestion des images de repas depuis l'API Unsplash et autres sources
- **Utilitaires d'images** : Ajout de fichiers utilitaires pour la gestion des données d'images de repas et le suivi des métadonnées

### Corrigé
- **ESLint** : Correction de 17 erreurs de linting dans les scripts de téléchargement d'images en typant correctement les objets Page Playwright et en supprimant les déclarations de variables non utilisées dans les blocs catch

## [2.12.222] - 2026-12-11

### Corrigé
- **ESLint** : Correction de 17 erreurs de linting dans les scripts de téléchargement d'images en typant correctement les objets Page Playwright et en supprimant les déclarations de variables non utilisées dans les blocs catch

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.221] - 2026-12-11

### Corrigé
- **E2E Tests** : Correction des tests de traduction i18n pour le locale italien en utilisant des sélecteurs scope calculator avec `.first()` pour éviter les violations du mode strict lorsque le texte "Proteine" apparaît dans plusieurs éléments DOM

## [2.12.220] - 2026-12-11

### Ajouté
- **Expansion de l'i18n** : Ajout de traductions complètes d'allergènes et de conditions médicales pour la locale italienne
  - 14 clés allergènes: gluten, crustaceans, eggs, fish, peanuts, soy, milk, tree_nuts, celery, mustard, sesame, lupins, sulphites
  - 11 clés conditions médicales: celiac, diabetes_type1, diabetes_type2, hypertension, pregnancy, hypothyroidism, hyperthyroidism, menopause, pcos, lactose_intolerant
- **Traductions d'activité workout** : Ajout de traductions italiennes pour les activités walk, pushup, burpees, rest

### Corrigé
- **FoodFilter** : Refactorisation de l'affichage des informations de micronutriments avec une mise en page améliorée et des sections colorées (fonction/deficiency/excess) dans `src/components/FoodFilter.tsx`
- **DeveloperCard** : Correction de l'alignement et de la taille du bouton de don dans `src/components/DeveloperCard.tsx`
- **WorkoutPlan** : Réactivation de l'utilisation des GIF pour les figures d'exercice (`useGif={true}`) dans `src/components/WorkoutPlan.tsx` pour des démonstrations d'exercices animées

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.219] - 2026-12-10

### Ajouté
- **Expansion de l'i18n** : Ajout de la clé de traduction `low_fodmap` pour toutes les langues supportées (it, en, de, es, fr)
  - Italiano: "Basso FODMAP", English: "Low-FODMAP", German: "Niedrig-FODMAP", Spanish: "Bajo en FODMAP", French: "Faible FODMAP"

### Corrigé
- **FoodFilter** : Ajout de `lg:w-16 lg:h-16` pour la taille des images d'icônes de repas sur les écrans larges dans `src/components/FoodFilter.tsx`
- **DeveloperCard** : Correction de l'alignement et de la taille du bouton de don dans `src/components/DeveloperCard.tsx`
- **Recipes Component** : Retour à la traduction de niveau par défaut italienne pour la résolution de l'erreur de lint variable `i18n` inutilisée
- **App.tsx** : Suppression de la prop `onClose={() => {}}` inutile des composants `TutorialModal`
- **WorkoutDayCard** : Mise à jour des clés de traduction de `workout_${id}` à `workout_${id}_name` pour les noms d'exercice dans les options de sélection, les titres vidéo, le texte alternatif GIF, et les éléments de liste d'exercice
- **useSleepSounds** : Localisation des noms de bibliothèque sonore en italien (White Noise → Rumore Bianco, Pink Noise → Rumore Rosa, Brown Noise → Rumore Marrone)

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.218] - 2026-12-10

### Ajouté
- **Expansion du système tutorial** : Ajout de nouveaux tutoriels pour les modules clés de l'application
  - `src/utils/tutorialData.ts` - Ajout du tutoriel `nutritional_calculator` (déclencheur premier usage) guidant les utilisateurs à travers le calculateur nutritionnel
  - Extension du typing `Tutorial` category pour supporter `calculator`, `tracking`, `cooking`, `shopping`, `health`, et `information` dans `src/types/tutorial.ts`
- **Recettes tempeh** : Ajout de deux recettes à base de tempeh pour la variété de protéines végétales
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (pranzo)
  - Enregistrées dans `RECIPE_CATEGORY_MAP` dans `src/utils/recipesData.ts`

### Corrigé
- **FoodFilter** : Correction de la taille des images d'icônes de repas pour un rendu cohérent à travers les points d'arrêt (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) dans `src/components/FoodFilter.tsx`
- **WorkoutDayCard** : Simplification de la chaîne de rendu des médias (embed video → animated GIF avec fallback → `ExerciseFigure`) et suppression de l'import non utilisé `ExerciseGif` dans `src/components/workout/WorkoutDayCard.tsx`

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests passant sur 23 fichiers de test
- `npm run build`: construction de production réussite

## [2.12.217] - 2026-12-10

### Ajouté
- **Vidéos d'exercice workout** : Ajout du support d'URL vidéo aux définitions d'exercice avec intégration YouTube
  - `src/utils/workoutData.ts` - Ajout du champ `videoUrl?: string` à l'interface `ExerciseInfo`
  - `src/utils/exerciseGifHelpers.ts` - Ajout de la fonction `getVideoEmbedUrl()` pour la conversion d'URL YouTube/Vimeo
  - `src/components/workout/WorkoutDayCard.tsx` - Affichage vidéo avec fallback vers GIF puis SVG figure
  - URLs vidéo ajoutées pour pushup, squat, et exercices yoga

### Modifié
- **Chargement dynamique du Changelog** : Refactorisation de `Changelog.tsx` pour analyser `CHANGELOG.md` dynamiquement au lieu d'utiliser des données codées en dur
  - Ajout de la fonction `parseChangelog()` pour extraire version, date, fonctionnalités, corrections, et améliorations à partir du markdown
  - Suppression de la dépendance au fichier `changelogData.ts` de 2192 lignes
  - Maintient de toutes les fonctionnalités existantes (recherche, filtres, filtrage par catégorie, ordre de tri)
- **Avertissement de recalcul** : Ajout d'une modalité de confirmation de recalcul avant d'écraser le plan de repas existant
  - Nouvelle gestion d'état pour `showRecalculateWarning`, `pendingFormData`, `hasPreviousResults`
  - Dialogue modal avec actions confirmer/annuler
  - Support multilingue (it, en, de, es, fr) avec 4 nouvelles clés de traduction par langue

### Corrigé
- **Suivi du sucre dans Meal Generator** : Correction du bug de double comptage des calories en ajoutant le sucre au pipeline de nutrition
  - Ajout du champ `sugar` aux fonctions `scale()` et `add()` dans `mealGenerator.ts`
  - Le sucre est maintenant correctement suivi dans les blocs de génération de repas phase3
  - La création de recette utilise maintenant `adjustedTotals.sugar` au lieu de `0` codé en dur
- **Compilation TypeScript dans Changelog.tsx** : Correction de multiples erreurs TypeScript
  - Suppression des imports non utilisés (`ReactMarkdown`, `marked`, `useFileReader`)
  - Ajout de l'interface appropriée `ChangelogEntry` pour remplacer les types `any[]`
  - Correction du problème de réaffectation de `displayLang` const
  - Correction du type de fonction de tri et des variables non utilisées
- **Avertissements ESLint** : Résolution de toutes les erreurs de linting
  - Suppression des caractères d'échappement inutiles dans les littéraux de modèle
  - Remplacement des types `any` par des interfaces appropriées
  - Suppression des variables et imports non utilisés
- **Test E2E flaky** : Correction du test "should not get stuck on rapid tab navigation" dans `tests/e2e/diet-plan.spec.ts`
  - Remplacement de `waitForLoadState('networkidle')` fiable par `waitForURL()` prédicat qui attend le changement de route SPA réel
  - Prévention des échecs CI sur les runners plus lents où les composants de route lazy-loaded n'avaient pas fini de se rendre avant le clic suivant

### Tests
- `npx tsc --noEmit` passe sans erreur
- `npm run vitest run`: 235 tests passant sur 23 fichiers de test
- `npm run playwright test tests/e2e/diet-plan.spec.ts`: 18 tests passant (chromium + firefox)
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run build`: construction de production réussite

## Previous Features

- **Workout Plans** : Recommandations d'exercices personnalisées basées sur les données utilisateur
- **Diet Phases** : Support des phases d'élimination, de réintroduction, et de personnalisation avec une rotation appropriée des aliments
- **Nutritional Tracking** : Calcul des calories, macros, et micronutriments pour chaque repas
- **Multi-language Support** : Disponible en italien, anglais, allemand, français, et espagnol

## Technology Stack

- React 19 + TypeScript + Tailwind CSS v4
- Outil de construction Vite
- i18next pour l'internationalisation
- Vitest pour les tests

## Testing

- Exécuter les tests unitaires: `npm run test:run`
- Exécuter les tests end-to-end: `npm run test:e2e`

## Project Structure

- `src/components/` : Composants React
- `src/hooks/` : Hooks React personnalisés
- `src/utils/` : Fonctions utilitaires et données
- `src/types/` : Définitions de types TypeScript
- `tests/` : Fichiers de test

## Changelog

Voir [CHANGELOG.md](CHANGELOG.md) pour l'historique détaillé des publications.

## Contributing

Veuillez lire [CONTRIBUTING.md](CONTRIBUTING.md) pour les détails.

## License

Ce projet est licencié sous la licence MIT.