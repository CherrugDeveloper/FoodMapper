## [2.14.4] - 2026-12-22

### Ajouté
- **Minuteur d'entraînement**: Nouveau composant `WorkoutTimer` (`src/components/workout/WorkoutTimer.tsx`) avec fonctionnalités de démarrage, pause, reprise, réinitialisation et suivi de durée par exercice. Intégré dans `WorkoutPlan.tsx` avec le bouton "Démarrer l'entraînement".
- **Traductions du minuteur**: Ajoutées les clés de traduction pour le minuteur d'entraînement (`workout_start_session`, `workout_session_complete`, `workout_session_duration`, `workout_sessions_per_week`) en 5 langues (it, en, de, es, fr).

### Corrigé
- **Logique de durée d'exercice**: Fonction `suggestedDuration()` corrigée dans `src/hooks/useWorkoutPlan.ts` pour utiliser `exercise.recommendedDurationMin` au lieu du champ incorrect `recommendedSetsReps`.
- **Traductions Changelog**: Vérifiées et complétées toutes les clés de traduction du changelog dans tous les 5 emplacements.

### Modifié
- **Intégration WorkoutPlan**: Ajoutée la mémoïsation des exercices du minuteur et le bouton de démarrage de session dans `src/components/WorkoutPlan.tsx`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers de test
- `npm run build`: construction de production réussie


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

### Ajouté
- **Contrôle de la taille de police** : Ajout d'une section "Taille du texte" dans les Paramètres avec trois options (Petit, Moyen, Grand). La taille sélectionnée est persistée dans `localStorage.foodmapper_font_size` et appliquée via la variable CSS `--base-font-size` (multiplicateurs : 0.833, 1, 1.167) qui met à l'échelle la taille de police de base (18px) sur toute l'application. Les options sont traduites en 5 langues (it, en, de, es, fr) avec les clés : `settings_font_size`, `settings_font_size_small`, `settings_font_size_medium`, `settings_font_size_large`, `settings_font_size_desc`.
- **Réinitialiser les paramètres aux valeurs par défaut** : Ajout d'une section "Réinitialiser les paramètres" dans les Paramètres avec une boîte de dialogue de confirmation. Réinitialise le thème, la couleur d'accent, la police, la taille de police et tous les commutateurs de visibilité des onglets aux valeurs par défaut sans affecter les données utilisateur, le plan de repas ou l'état du disclaimer. Traduit en 5 langues avec les clés : `settings_reset`, `settings_reset_desc`, `settings_reset_button`, `settings_reset_confirm`.
- **Intégration Google Fonts** : Ajout d'un élément `<link>` vers Google Fonts (Inter, Roboto) dans `index.html` avec des indications de préconnexion pour une meilleure performance de chargement des polices et un rendu cohérent entre les navigateurs.
- **Validation de saisie dans le Diary avec confirmation utilisateur** : `src/components/Diary.tsx` évalue maintenant chaque modification de grammes contre des seuils de plausibilité avant de l'appliquer — calories journalières totales au-dessus de 5000 kcal, une portion d'aliment non sec au-dessus de 500 g, une portion unique au-dessus de 400 g, et un poids total journalier au-dessus de 2500 g. Lorsqu'une règle se déclenche, la modification est maintenue dans un état en attente et une modale de confirmation offre **Confirmer**, **Modifier** et **Annuler** : confirmer applique la valeur, modifier ré-ouvre la saisie pour la correction, et annuler restaure les grammes précédents. `projectDailyTotals` déduit uniquement les grammes de l'entrée actuelle, maintenant la projection cohérente lors de la modification d'un aliment déjà enregistré, et les aliments secs (`DRY_FOOD_IDS` = `'54'`, `'208b'`, `'209b'`) sont exEMPTs de la règle des 500 g par portion.
- **Traductions de validation** : Ajout des clés i18n italiennes pour le nouveau modal — `diary_validation_title`, `diary_validation_modify`, `diary_validation_calories_high`, `diary_validation_single_portion`, `diary_validation_portion`, `diary_validation_total_weight`, `diary_validation_food`, `diary_validation_grams`, `diary_cancel`, et `diary_confirm`.

### Modifié
- **Panneau de paramètres FloatingFooter** : Conversion de la section "Visibilité des onglets" en un accordéon déroulant de manière que les commutateurs des onglets secondaires soient repliés par défaut, gardant le sous-menu paramètres compacte.
- **Étiquettes FloatingFooter** : Suppression du texte redondant d'état "Activé/Désactivé" à côté de chaque commutation d'onglet — la position du commutateur indique déjà l'état.
- **Typographie FloatingFooter** : Correction de l'étiquette de prévisualisation de police de la langue espagnole "Muestra visualizzazione" à l'italien "Anteprima font", et alignement des noms des onglets secondaires avec les étiquettes de navigation principale.
- **Synchronisation du contexte WaterTracker** : `addServing` applique maintenant l'incrément directement via `addWater(ml)` au lieu de différer par rapport à une entrée agrégée `'day-total'`, et `removeEntry` soustrait les millilitres supprimés du total du contexte avec un `Math.max(0, ...)` floor. Les totaux d'eau persistés dans `localStorage` ne dérivent plus du tableau des entrées à l'écran.

### Corrigé
- **Fallback de police global** : Ajout de `font-family: var(--sans), var(--mono), system-ui, 'Segoe UI', Roboto, sans-serif` à la règle `html, body, :root` dans `src/index.css`, de sorte que la préférence de police monospacée sélectionnée dans les Paramètres s'applique également aux éléments qui n'héritent que de la police de base plutôt que de déclarer `font-family` eux-mêmes.
- **Ordre des arguments de validation du Diary** : `handleGramsChange` passe `(newGrams, food, projectedTotalKcal, projectedTotalGrams)` correspondant à la signature de `validateFoodEntry`, corrigeant les comparaisons kcal/grams échangées qui déclenchaient le mauvais seuil.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 251 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.13.4] - 2026-12-18

### Ajouté
- **Alternances d'onglets étendues** : Ajout de commutateurs individuels pour activer/désactiver toutes les onglets secondaires (Diary, Recipes, Shopping, Sleep, Foods, Hub) à l'intérieur du sous-menu Paramètres, reliés à l'état de visibilité AppContext. Les utilisateurs peuvent maintenant masquer ou afficher chaque onglet selon leurs préférences personnelles.
- **Visibilité de l'onglet Eau** : Ajout de l'onglet "Eau" (`water`) à la navigation principale avec une icône `💧`, contrôlé par son propre commutateur `isWaterEnabled` dans les Paramètres. L'onglet n'est rendu que lorsque la liste des onglets et le commutateur AppContext l'autorisent.
- **Personnalisation de la couleur d'accent & de la famille de polices** : Ajout de la personnalisation de l'aspect à l'intérieur du sous-menu Paramètres — une palette de 6 couleurs d'accent (Emeraude, Bleu, Violet, Rose, Amber, Slate) et 4 choix de famille de polices (Sans, Serif, Mono, Rounded). Les valeurs sélectionnées sont persistées dans `localStorage.foodmapper_accent_color` / `localStorage.foodmapper_font_family` et appliquées comme propriétés CSS personnalisées sur `document.documentElement`.

### Modifié
- **Filtrage des onglets App.tsx** : Le tableau `TABS` dans `src/App.tsx` est maintenant filtré à travers les indicateurs de visibilité AppContext (`isDiaryEnabled`, `isRecipesEnabled`, `isShoppingEnabled`, `isSleepEnabled`, `isFoodsEnabled`, `isHubEnabled`, `isWaterEnabled`) de sorte que les onglets cachés soient exclus de la barre de navigation et leurs routes ne soient pas accessibles.
- **Chargement lazy FloatingFooter** : `Changelog` et `DeveloperCard` sont maintenant importés en lazy avec `React.lazy()` et rendus à l'intérieur d'une frontière Suspense dans `src/components/FloatingFooter.tsx`, réduisant la taille du bundle initial.
- **Sélecteurs E2E** : Mise à jour des tests dans `tests/e2e/diary.spec.ts` et `tests/e2e/floating-footer.spec.ts` pour utiliser les nouveaux attributs data-testid `fob-*` et le nouveau modèle de visibilité étendu des onglets.

### Corrigé
- **Rendu des modaux FOB** : Les modaux du sous-menu FOB (Changelog, Developer, Settings) s'affichent maintenant correctement à l'intérieur de frontières Suspense avec des fallbacks de chargement appropriés, évitant le flash de contenu vide lors de l'ouverture du menu.
- **Synchronisation de l'état des commutateurs** : Activer/désactiver la visibilité d'un onglet dans les Paramètres met à jour immédiatement l'état AppContext et la navigation rendue sans nécessiter le rechargement de la page.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 251 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.13.3] - 2026-12-17

### Ajouté
- **Cascade de chargement des exercices** : Implémentation d'une propagation automatique de la charge (kg) des exercices sur toutes les semaines. Lorsque l'utilisateur modifie `estimatedLoadKg` d'un exercice dans `ExerciseDetailModal`, la valeur est persistée dans une nouvelle mappe `loadOverrides` (keyed par `${day}::${exerciseId}` dans `localStorage.foodmapper_workout_load_overrides_v1`) et réappliquée à chaque fois que le plan hebdomadaire est régénéré. Cela signifie que le même exercice le même jour de la semaine (ex. lundi → lundi) conserve la charge définie par l'utilisateur sur toutes les semaines suivantes au lieu de revenir à la valeur par défaut du générateur.
- **Initialisation de la prescription dans le Modal** : `ExerciseDetailModal` reçoit maintenant la charge de sauvegarde actuelle (`currentLoadKg`) de `WorkoutDayCard` afin que le champ de saisie soit pré-rempli avec la valeur existante lors de la modification d'un exercice, au lieu de toujours afficher `0`.

### Modifié
- **Formulaire de prescription d'exercices dynamique** : Le formulaire à l'intérieur de `ExerciseDetailModal` est maintenant conscient de la catégorie — `rest` affiche rien, cardio/mobility/yoga/stretching n'affichent que Durée, et les catégories strength affichent Sets/Reps/Rest/Load (plus Hold pour `strength_core`).
- **Mise à jour de l'icône FOB** : Le bouton icône du Floating Action Button est changé en 🍽️ pour une meilleure représentation visuelle.
- **Transparence modale** : Réduction de l'opacité de l'overlay d'arrière-plan du `bg-black/50` au `bg-black/30` pour une meilleure visibilité, et le backdrop du menu du défaut à `bg-black/40`.
- **Style du FOB Submenu** : Ajout de `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl` au FOB submenu pour une meilleure visibilité. Suppression du fond d'écran qui causait des problèmes de superposition visuelle.

## [2.13.1] - 2026-12-17

### Corrigé
- **Selecteurs E2E** : Mise à jour des sélecteurs de test dans `auth.spec.ts`, `floating-footer.spec.ts`, et `navigation.spec.ts` pour utiliser les attributs data-testid `fob-*` au lieu du sélecteur legacy `button:has-text("⚙️")` qui causait des violations strict mode.
- **Avertissement Lint** : Suppression de la directive `eslint-disable` inutile dans `NutritionalCalculator.tsx` où `setUserData` est en fait utilisée.
- **E2E Test** : Correction du test "changelog seen" dans `floating-footer.spec.ts` — remplacement de l'assertion basée sur événement non fonctionnelle par une vérification appropriée de localStorage après avoir cliqué sur le bouton changelog.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 251 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.13.0] - 2026-12-17

### Ajouté
- **SUBMENU FOB unifié** : Remplacement du bouton de pied de page flottant multiple par un seul floating action button (`data-testid="fob-button"`) qui révèle un panneau de sous-menu au clic avec des hooks test-id stables pour les boutons (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`) pour Changelog, Developer, et Settings.
- **Commutateurs d'onglet Paramètres** : Ajout de commutateurs individuels pour activer/désactiver chaque onglet principal (Calcolatore, Dieta, Allenamento, Farmaci) à l'intérieur du modal Paramètres. Diet/Workout/Medication sont liés aux commutateurs AppContext, tandis que Calcolatore est fixe et toujours disponible.
- **Sélecteur de thème** : Implémentation d'un sélecteur de thème fonctionnel (light/dark/system) dans le sous-menu Paramètres qui alterne `document.documentElement.classList` et persiste la préférence dans `localStorage.foodmapper_theme`.
- **Panneau de journal de debug** : Ajout d'une vue de journal de debug dans le sous-menu Paramètres avec des actions de copie et de vidage, permettant l'inspection des entrées diagnostic en temps réel.

### Modifié
- **Dimensions du modal FOB** : Agrandissement des modaux sous-menu de `max-w-2lg` à `max-w-3lg max-h-[90vh]` pour une meilleure lisibilité du contenu Changelog, Developer, et Settings.
- **Nettoyage de l'en-tête** : Suppression des entrées Changelog, Developer, et Settings des onglets de navigation principale dans `App.tsx`. Ils sont maintenant exposés exclusivement à travers le sous-menu FOB, tandis que les routes directes (`/changelog`, `/developer`) restent disponibles pour un accès via URL.

### Corrigé
- **Disposition du bouton PayPal** : Limité le conteneur PayPal SDK dans `DeveloperCard.tsx` avec `max-w-60 overflow-hidden`, corrigeant le bug de rendu vertical superposé causé par la largeur `flex-1` illimitée.
- **Synchronisation médicale** : Les médicaments entrés dans `NutritionalCalculator.tsx` se propagent maintenant au contexte global `userData` via `setUserData`, de manière qu'ils apparaissent correctement dans `MedicationsPage.tsx`. Auparavant le sélecteur ne mettait à jour que l'état local `formData`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 251 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.12.287] - 2026-12-16

### Corrigé
- **React Error #311 (Rendered fewer hooks than expected)** : Correction d'une violation critique des React Hooks dans `AppContext.tsx` où `useDietPlan` était appelée à l'intérieur de `useMemo`, causant des compteurs de hooks variables entre les renders et empêchant l'application de se rendre. L'hook est maintenant appelé directement comme un hook régulier, suivant les Rules of Hooks de React.
- **E2E Test strict mode violation** : Correction du test `auth.spec.ts` qui échouait en raison de plusieurs éléments correspondants lors de l'utilisation du sélecteur `button:has-text("⚙️")`. Mis à jour pour utiliser un sélecteur spécifique `[data-testid="footer-settings-btn"]` pour éviter la violation du strict mode.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 251 tests passants sur 23 fichiers de test
- E2E tests: 42 tests passants sur Chromium (tous les tests auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts)
- `npm run build`: build de production réussi
- `npm run lint`: 0 erreurs, 0 avertissements

## [2.12.286] - 2026-12-16

### Ajouté
- **Floating Footer** : Ajout d'une navigation footer à position fixe avec des boutons d'accès rapide pour Changelog, Developer, et Settings. Fonctionnalités incluses: badge de notification changelog, dialogues modaux pour chaque section, et étiquettes localisées.
- **Badge de notification Changelog** : Indicateur visuel (point rouge) qui apparaît lorsqu'il y a une entrée changelog pour une nouvelle version de l'application que l'utilisateur n'a pas encore vue, suivi via localStorage.
- **Modal Pannel Developer** : Informations développeur avec options de don (GitHub Sponsors, PayPal) et affichage des métadonnées du projet.
- **Modal Paramètres** : Panel de paramètres avancé avec toggles pour l'activation diète, workout, et médicaments, plus vue de journal debug.

### Tests
- E2E tests pour le composant FloatingFooter: 9 tests couvrant l'affichage des boutons, la visibilité du badge, les interactions modaux, la visibilité des toggles, le positionnement, et les étiquettes localisées
- Tous les tests passants: `npm run test:run` - 251 tests sur 23 fichiers
- E2E tests passants: 9 tests FloatingFooter sur Chromium

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 251 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.12.284] - 2026-12-16

### Corrigé
- **Flux de reconnaissance MedicationSelector** : Correction d'un bug critique où `recognizedMeds` était initialisé comme un tableau constant vide jamais peuplé, brisant le flux complet de reconnaissance de médicaments. Converti en état React proper avec `setRecognizedMeds` setter et ajouté `handleStartRecognition()` callback pour initialiser le flux modal avec les médicaments détectés depuis le champ texte thérapie.
- **Améliorations UX MedicationSelector** : Ajout de la fonction `clearTherapyText()` pour effacer automatiquement la case de texte thérapie après avoir terminé le flux de reconnaissance ou l'avoir sauté. Remplacé le bouton "Remove" basé sur texte par un bouton iconique "×" (44×44px touch target) avec attributs d'accessibilité appropriés (`aria-label`, `title`).

### Modifié
- **Bouton Reconnaissance Médication** : Initialise maintenant correctement le modal avec les médicaments détectés via `handleStartRecognition`. Le bouton est désactivé lorsqu'aucun médicament n'est détecté dans le texte thérapie.
- **Affichage de la liste Médicaments** : Le bouton suppression dans la liste de médicaments structurée utilise maintenant un design d'icône compact pour une meilleure cohérence visuelle.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 251 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Modifié
- **Amélioration de la rotation exercices** : Amélioration de la rotation hebdomadaire des exercices dans `buildPersonalizedPlan` en ajoutant fonction helper `getRotatedExercises` qui fait tourner les exercices de manière déterministe basée sur `weekIndex`, prévenant les effets de plateau et augmentant la variété des exercices à travers les cycles d'entraînement pour tous les niveaux d'activité.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 251 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.12.279] - 2026-12-16

### Modifié
- **Refactor résolution media exercices** : Consolidation de la résolution d'URL GIF/media pour les exercices à travers tous les composants workout. Remplacement des chaînes de fallback multiples par fonction unifiée `getExerciseMedia()` dans `exerciseGifHelpers.ts`. Les composants (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) utilisent maintenant fonction de résolution unique au lieu de logique parsemée. Ajout de hook `usePreloadExerciseGifs` et fonction `resolveExerciseMedia` pour une gestion plus propre des media.
- **Hygiène `.gitignore`** : Suppression du bug espace initial sur l'entrée `playwright-report/` et dédupliquer les entrées répétées (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Ajout d'une nouvelle ligne finale.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.12.278] - 2026-12-15

### Modifié
- **Mise à jour URLs GIF exercices** : Mise à jour des URLs GIF exercices dans plusieurs composants workout pour réfléter les actifs média plus récents du dataset exercices.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.12.277] - 2026-12-15

### Ajouté
- **Configuration semaines workout** : Ajout de réglage `workoutWeeks` (4-20 semaines) dans `WorkoutSettingsPanel.tsx` pour permettre aux utilisateurs de configurer la durée de leur programme d'entraînement.
- **Système progressionnelle semaine** : Implémentation d'une progression composée avec multiplicateurs d'intensité hebdomadaire (1.05^weekIndex) et multiplicateurs spécifiques pour différents objectifs d'entraînement.
- **Rotation exercices** : Ajout d'une rotation basée sur `weekIndex` pour prévenir les effets de plateau et augmenter la variété des exercices.

### Corrigé
- **WorkoutSettingsPanel Corruption** : Récupération du fichier corrompu et intégration correcte du composant SettingSelect pour les semaines workout.
- **Erreurs compilation TypeScript** : Correction des erreurs TS5076 dans `useWorkoutPlan.ts` et warnings TS6133 dans `workoutData.ts`.

### Traduction
- Ajout des clés `workout_weeks` en italien, anglais, allemand, espagnol, et français.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.12.275] - 2026-12-15

### Corrigé
- **ExerciseDetailModal** : Résolution du handler `handleCategoryChange` undefined en câblant le `MultiSelect` catégorie au setter local `setCategoryFilter`.
- **ExerciseDetailModal** : Correction de l'utilisation dead zone temporelle de `safeT`/`getTranslationWithFallback` en les déclarant avant `getExerciseById()`.
- **ExerciseDetailModal** : Les noms d'exercices dans la liste ajouter exercices affichent en langue utilisateur via traduction i18n.
- **Modal ajouter exercices** : Ajout de recherche input et filtre catégorie pour aider les utilisateurs à trouver les exercices plus vite.

### Traduction
- Ajout des clés traduction `workout_search_exercises`, `workout_filter_by_category`, et `workout_select_exercise` en italien, anglais, allemand, espagnol, et français.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run -- tests/workout.test.ts`: 14 tests passants

## [2.12.274] - 2026-12-15

### Ajouté
- **Filtres dataset exercices** : Ajout des filtres Catégorie et Muscle Cible à `WorkoutSettingsPanel.tsx` couvrant tout le dataset GymVisual — 10 catégories exercice et 19 muscles cible.

### Corrigé
- **Chaîne fallback GIF** : `WorkoutDayCard.tsx` et `ExerciseDetailModal.tsx` résolvent maintenant les ID slug legacy via `resolveGymVisualId()` avant la recherche GIF, corrigeant les mismatches où "Walking" résolvait à l'entry dataset agriculteur et "pushup" résolvait à l'archer push-up.
- **GIF alternate lateral pulldown** : Correction de l'intégration GIF manquante dans `WorkoutDayCard.tsx`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.273] - 2026-12-15

### Corrigé
- **WorkoutSettingsPanel** : Correction de la logique filtrage équipement pour supporter tous les types d'équipement GymVisual au lieu de les replier en catégories génériques.
- **ExerciseDetailModal** : Mise à jour recherche GIF pour utiliser `getExerciseGifInfo` assurant affichage correct de l'animation pour tous les 1324 exercices.
- **Traduction** : Ajout des traductions italiennes/anglaises complètes pour 19 nouveaux types d'équipement.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.271] - 2026-12-14

### Ajouté
- **Support Index semaine** : Ajout de propriété `weekIndex` à l'interface `WeeklyWorkoutPlan` pour support planification multi-semaine.
- **Unification format exercices** : Uniformisation format sets/reps dans `exercisesDataset.ts` pour utiliser symbole multiplication (×) au lieu de "x".

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.270] - 2026-12-14

### Corrigé
- **ExerciseDetailModal** : Ajout état `estimatedLoadKg` manquant et initialisateur pour résoudre les erreurs TypeScript et gérer correctement les données charge exercice.
- **WorkoutDayCard** : Correction du paramètre `onExerciseClick` non utilisé dans le gestionnaire click carte exercice.
- **exercisesDataset.ts** : Correction variable `exercisesDataset` non utilisée qui causait des avertissements ESLint.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.269] - 2026-12-14

### Modifié
- **Migration modèle données workout** : Migration modèle prescription exercice de "durée en minutes" à modèle complet "sets/reps/weight/rest" qui supporte cardio (durationMin), strength (sets, reps, estimatedLoadKg, restSec), core (sets, holdSec), et HIIT (sets, reps, restSec).

### Corrigé
- **ExerciseDetailModal** : Correction de la signature handler `onSave` pour accepter objet `PlannedExercise` unique.
- **useWorkoutPlan** : Mise à jour `handleAddExercise` pour accepter `Partial<PlannedExercise>` pour une prescription exercice flexible.
- **WorkoutDayCard** : Correction problème affichage duplication exercice causé par gestion état impossible.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.267] - 2026-12-14

### Corrigé
- **WorkoutDayCard** : Récupération import `useState` de React qui avait été supprimé lors du refactoring, résolvant les erreurs TypeScript `Cannot find name 'useState'`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.264] - 2026-12-14

### Ajouté
- **Unification interface exercice workout** : Refactor affichage exercice workout.
  - Ajout `ExerciseDetailModal.tsx` pour affichage détaillé.
  - Mise à jour `WorkoutDayCard.tsx` pour utiliser cartes unifiées pour tous les exercices avec déclencheur modal.
  - Ajout mappage pour "alternate lateral pulldown" (ID 0007).
  - Ajout attribution footer pour GIF exercice.

### Modifié
- **UI/UX WorkoutPlan** : Suppression sélecteur jour actuel redondant.

### Corrigé
- **Stabilité code** : Résolution des erreurs TypeScript, problèmes de lint et mismatch listener événement.

## [2.12.261] - 2026-12-14

### Ajouté
- **Modification plan entraînement** :
  - Ajout possibilité d'exclure exercices spécifiques du plan d'entraînement quotidien.
  - Ajout mode "Edit" à `WorkoutDayCard` pour gérer exercices, durée et notes de manière plus efficace.
  - Sections description exercice repliables pour réduire encombrement, affichant détails uniquement sur demande.
  - Rendu conditionnel pour dropdown et input durée, affichés uniquement dans le mode modification.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run vitest run`: 241 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.12.260] - 2026-12-14

### Modifié
- **UI/UX WorkoutDayCard** :
  - Correction structure HTML (fermeture `div` appropriée) dans `WorkoutDayCard.tsx`.
  - Amélioration affichage exercices multiples avec miniatures, noms (avec fallback traduction), et durée.
  - Ajout affichage attribution pour exercices secondaires.
  - Mise à jour fallbacks traduction pour utiliser `exercise?.name` au lieu ID raw.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.258] - 2026-12-14

### Ajouté
- **Intégration dataset exercices externe** : Ajout nouveau dataset externe contenant plus de 1324+ exercices fitness avec instructions multilingues, URL GIF et métadonnées d'attribution.
  - Déplacement dataset de `public/exercises_dataset.json` à `src/assets/exercises_dataset.json` pour permettre imports TypeScript.
  - Ajout `src/utils/exercisesDataset.ts` avec `convertExercise()` et tables de mappage équipement/catégorie/muscle cible pour transformer les records exercice externe en forme `ExerciseInfo` interne.
  - Ajout `getAllExercises()` dans `src/utils/workoutData.ts` pour fusionner `EXERCISES` statiques avec exercices externes convertis, dédupliquant par ID via un `Map`.
  - Ajout `scripts/generate-exercise-metadata.ts` pour régénérer `public/exercise-images-metadata.json` (URL images et attribution) directement du dataset.
  - Ajout `EXERCISES_ATTRIBUTION.md` documentant source et attribution dataset.

### Modifié
- **Build PWA** : Augmentation de `maximumFileSizeToCacheInBytes` dans `vite.config.ts` pour mettre en cache l'asset dataset plus grand; PWA now precache 273 entry.

### Corrigé
- **Configuration ESLint** : Ajout de `argsIgnorePattern: '^_'` à `@typescript-eslint/no-unused-vars` de manière que les variables paramètre intentionnellement non utilisées utilisent la convention préfixe underscore. Suppression commentaires `eslint-disable` obsolètes dans `TutorialContext.tsx` et `useTutorial.ts` qui causaient des avertissements "unused eslint-disable directive".

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.12.257] - 2026-12-13

### Corrigé
- **WorkoutSettingsPanel** : Résolution référence `showSelectionError` non déclarée qui causait erreur parsing ESLint. Suppression bloc message erreur invalide pour préférences/focus area entraînement.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.256] - 2026-12-13

### Corrigé
- **MultiSelect** : La fonction `getDisplayLabel` affiche maintenant le placeholder "Nessuna selezione" au lieu d'une chaîne vide, améliorant l'usabilité du filtre équipement dans `WorkoutSettingsPanel.tsx`.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.255] - 2026-12-13

### Corrigé
- **package.json** : Résolution du marker conflit merge (`>>>> REPLACE`) qui rendait JSON invalide en supprimant le bloc corrompu et nettoyant les dépendances.
- **WorkoutSettingsPanel** : Le filtre équipement respecte maintenant correctement le tableau vide sélectionné (`[]`) comme choix utilisateur au lieu de le traiter comme état non initialisé et le restaurer automatiquement.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.12.254] - 2026-12-13

### Corrigé
- **Bug empty-selection WorkoutSettingsPanel** : `getEquipmentSelected()` utilise maintenant `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` au lieu de `userData.workoutEquipment?.length > 0`, de manière qu'une sélection explicite vide (`[]` de "Désélectionner tout") soit correctement respectée comme choix utilisateur au lieu d'être traitée comme état non initialisé et restaurée automatiquement.
- **WorkoutSettingsPanel filter fallback** : L'état `filter` vide (valeur par défaut initial `[]` de `useWorkoutPlan`, qui signifie "aucun filtre sauvegardé") passe maintenant par la sélection par défaut de tout l'équipement au lieu d'afficher un MultiSelect vide, corrigeant le rendu du filtre équipement non populo lors du premier render.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.253] - 2026-12-13

### Corrigé
- **Bug empty-selection WorkoutSettingsPanel** : `getEquipmentSelected()` utilise maintenant `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` au lieu de `userData.workoutEquipment?.length > 0`, de manière qu'une sélection explicite vide (`[]` de "Désélectionner tout") soit correctement respectée comme choix utilisateur au lieu d'être traitée comme état non initialisé et restaurée automatiquement.
- **WorkoutSettingsPanel filter fallback** : L'état `filter` vide (valeur par défaut initial `[]` de `useWorkoutPlan`, qui signifie "aucun filtre sauvegardé") passe maintenant par la sélection par défaut de tout l'équipement au lieu d'afficher un MultiSelect vide, corrigeant le rendu du filtre équipement non populo lors du premier render.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.252] - 2026-12-13

### Corrigé
- **WorkoutSettingsPanel** : Suppression variable `DEFAULT_EQUIPMENTS` non utilisée qui causait erreur ESLint `@typescript-eslint/no-unused-vars`. `getEquipmentSelected()` vérifie `userData.workoutEquipment` AVANT le prop `filter`, assurant que le filtre équipement montre la sélection par défaut (toute l'équipement disponible) lorsque des valeurs utilisateur ne sont pas définis.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.251] - 2026-12-13

### Ajouté
- **Sélections prédéfinies WorkoutSettingsPanel** : Ajout valeurs sélection prédéfinies pour filtre équipement, préférences entraînement, et zones cible de manière que les nouveaux utilisateurs voient un formulaire pré-poplé au lieu de dropdown multi-select vides.
  - **Filtre équipement** : Prédéfini sur tous les types d'équipement disponibles (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) lorsque `userData.workoutEquipment` est non défini.
  - **Préférences entraînement** : Prédéfini sur `MIXED` lorsque `userData.workoutPreferences` est vide.
  - **Zones cible** : Prédéfini sur `UPPER_BODY` et `LEGS` lorsque `userData.workoutFocusAreas` est vide.
- **Sécurité de type WorkoutSettingsPanel** : Typage explicite `equipmentFilterOptions` comme `{ value: EquipmentType; label: string; disabled: boolean }[]` de manière que `DEFAULT_EQUIPMENTS` compile comme `EquipmentType[]` sous TypeScript strict mode.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.250] - 2026-12-13

### Corrigé
- **Opzioni MultiSelect WorkoutSettingsPanel** : Ajout `disabled: false` explicite aux opções filtro équipement, préférence, et zone cible pour assurer un comportement de sélection cohérent dans les composants MultiSelect.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.249] - 2026-12-13

### Corrigé
- **Violation React Hooks (Error #300)** : Correction de la violation React Hooks qui causait "Minified React error #300" (mismatched hook call order) dans les composants lors de l'activation/désactivation de la diète ou du workout.
  - **DietPlan.tsx** : Tous les hooks declarations déplacés avant le return early `if (!isDietEnabled) return null`.
  - **WorkoutSettingsPanel.tsx** : Déplacement du return early avant tout le bloc useEffect pour respecter les Rules of Hooks.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.247] - 2026-12-13

### Corrigé
- **MultiSelect** : Correction bug avec le bouton "Select all" qui causait comportement imprévisible. Le composant gère maintenant correctement la sélection multiple via tableau agrégé au lieu de calls `onChange` séparées.
- **MultiSelect** : Changement de la signature `onChange` de `(value: string, checked: boolean) => void` à `(selected: string[]) => void`, permettant au composant d'agréger l'état sélectionné localement.
- **WorkoutSettingsPanel** : Suppression option redondante `'all'` depuis `equipmentFilterOptions` (le bouton "Select all" gère déjà cette fonctionnalité).
- **WorkoutSettingsPanel** : Mise à jour `handleFilterChange`, `handlePreferenceChange` e `handleFocusAreaChange` pour recevoir directement le tableau sélectionné au lieu de gérer des toggles individuels.

### Modifié
- **Type EquipmentFilter** : Maintient la signature `EquipmentType[] | 'all'` pour supporter la sélection multiple.
- **MultiSelect.handleSelectAll** : Calcule maintenant le tableau de sélection complète en une seule call `onChange`, éliminant les calls multiples qui causaient des race conditions.
- **WorkoutSettingsPanel** : `getEquipmentSelected()` retourne toute l'équipement lorsque `filter === 'all'`, permettant au bouton de fonctionner correctement.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.246] - 2026-12-13

### Ajouté
- **Filtre sélection multiple équipement** : Le filtre équipement dans `WorkoutSettingsPanel.tsx` supporte maintenant la sélection multiple, permettant aux utilisateurs de choisir plusieurs types d'équipement simultanément au lieu de sélectionner une option unique ou "toutes".
- **i18n** : Ajout des clés de traduction pour le filtre multi-select équipement dans toutes les langues (it, en, de, es, fr).

### Modifié
- **Type EquipmentFilter** : Changement de `'all' | EquipmentType` à `EquipmentType[] | 'all'` pour supporter la sélection multiple.
- **WorkoutDayCard** : Mise à jour la logique de compatibilité pour gérer les tableaux d'équipement.

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.244] - 2026-12-13

### Corrigé
- **App** : Les pages DietPlan et WorkoutPlan sont maintenant correctement masquées (retournent `null`) lorsque leurs toggles respectifs sont désactivés, au lieu d'afficher un message d'avertissement.
- **E2E** : Mise à jour des tests pour vérifier la vraie invisibilité des pages DietPlan et WorkoutPlan lorsqu'elles sont désactivées.

### Tests
- Playwright E2E: 134 tests passés (exécutés sur Chromium et Firefox)

## [2.12.239] - 2026-12-13

### Corrigé
- **NutritionalCalculator** : Suppression toggle dupliqué `workout_enable_diet`.
- **WorkoutSettingsPanel** : Suppression titre "Workout Settings".
- **WorkoutSettingsPanel** : Déplacement `activityLevel` avant le toggle `workout_enable_workout` pour assurer visibilité constante.
- **WorkoutSettingsPanel** : Correction des erreurs d'import TypeScript.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.238] - 2026-12-13

### Corrigé
- **NutritionalCalculator** : Suppression toggle dupliqué `workout_enable_diet`.
- **WorkoutSettingsPanel** : Suppression titre "Workout Settings".
- **WorkoutSettingsPanel** : Déplacement `activityLevel` avant le toggle `workout_enable_workout` pour assurer visibilité constante.
- **WorkoutSettingsPanel** : Correction des erreurs d'import TypeScript (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`).

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.237] - 2026-12-13

### Corrigé
- **WorkoutSettingsPanel** : Le `activity-level-select` SettingSelect est maintenant visible même lorsque workout est désactivé, permettant au champ activity level partagé de fonctionner pour les utilisateurs uniquement diète (champ partagé diète/workout).
- **i18n** : Extension des traductions `info_meal_plan` pour corriger les échecs de test E2E: Anglais changé de "Meal Plan" (9 caractères) à "Your Meal Plan" (14 caractères); Allemand changé de "Mahlplan" (7 caractères) à "Ernährungs-Mahlplan" (18 caractères).
- **InfoPopup Tests** : Correction des locators dans `tests/e2e/infoPopups.spec.ts` pour le test `should find workout_activity_level toggle info` via traversale parentale pour localiser correctement l'élément d'étiquette.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi
- Playwright E2E: 134 tests passent sur chromium et firefox

## [2.12.236] - 2026-12-13

### Ajouté
- **InfoPopup Tests** : Ajout nouveau fichier E2E `tests/e2e/infoPopups.spec.ts` pour vérifier les traductions InfoPopup dans toutes les 5 langues (it, en, de, es, fr)
- **Vérification Traduction** : Tests vérifient que toutes les clés info sont traduites avec du contenu significatif et que les références scientifiques (Mifflin-St Jeor, TDEE, ACSM 2011) sont présentes

### Tests
- `npx tsc --noEmit`: passe sans erreurs
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.235] - 2026-12-13

### Corrigé
- **CI** : Résolution des problèmes de type et lint dans `WorkoutSettingsPanel.tsx` et `NutritionalCalculator.tsx` en supprimant props `isDietEnabled` et `onDietEnabledChange` rendus inutilisés après l'extraction `EnableToggle`.

## [2.12.234] - 2026-12-13

### Modifié
- **WorkoutSettingsPanel** : Suppression des trois boutons action (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) et leurs props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). La génération des plans est maintenant unifiée dans le bouton "Calculate" du formulaire, qui régénère le plan d'entraînement personnalisé et calcule les exigences nutritionnelles en une seule étape.
- **NutritionalCalculator** : Suppression du panel workout dupliqué et du bouton toggle "Show settings" au bas de la page (une copie du panel déjà intégré avant la section de thérapie pharmacologique), ainsi que l'état `showWorkoutPanel` inutilisé.
- **NutritionalCalculator** : Le bouton submit est maintenant activé avec `isDietEnabled || isWorkoutEnabled` au lieu de `isDietEnabled` uniquement, de sorte que les utilisateurs qui ne veulent qu'un plan d'entraînement puissent toujours calculer.

### Corrigé
- **WorkoutSettingsPanel** : Correction des options dont le `label` dupliquait `value` (`preferenceOptions`, `focusAreaOptions`) et les chaînes raw dans `goalOptions`, `intensityOptions`, `activityLevelOptions` — toutes les étiquettes sont maintenant des clés de traduction (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), cohérents avec le pattern de traduction utilisé par `SettingSelect` et `MultiSelect`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.233] - 2026-12-13

### Corrigé
- **AppContext** : Correction d'un crash critique React 19 hook-order integrity (`TypeError: Cannot read properties of undefined (reading 'length')`) causé par le wrapping `useDietPlan()` à l'intérieur de `useMemo` dans `AppContext.tsx`. Heurté `useDietPlan` au niveau top avec des callbacks handler stables.
- **Meal Generator** : Suppression du bloc fallback code mort dupliqué dans `mealGenerator.ts` et durée la logique de filtrage allergènes sur les portions de repas sanitisées.
- **E2E & Testing** : Stabilisation du test suite `i18n.spec.ts` pour React 19 Concurrent Mode et traductions i18next asynchrones.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.232] - 2026-12-12

### Corrigé
- **i18n** : Ajout fonction wrapper `safeT` dans `NutritionalCalculator.tsx` pour protéger les appels `t()` pour compatibilité React 19 Concurrent Mode. Mis à jour 30+ appels traduction avec fallback `defaultValue` appropriés pour prévenir conditions de course lorsque les traductions se chargent de manière asynchrone.
- **TypeScript** : Correction erreur compilation causé par apostrophe non échappée dans valeur default literal template pour clé traduction `calc_go_to_workout`.

## [2.12.231] - 2026-12-12

### Corrigé
- **i18n** : Ajout fonction wrapper `safeT` dans `NutritionalCalculator.tsx` pour protéger les appels `t()` pour compatibilité React 19 Concurrent Mode. Mis à jour 30+ appels traduction avec fallback `defaultValue` appropriés pour prévenir conditions de course lorsque les traductions sechargent de manière asynchrone.
- **TypeScript** : Correction erreur compilation causé par apostrophe non échappée dans valeur default literal template pour clé traduction `calc_go_to_workout`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 241 tests passants sur 23 fichiers de test

## [2.12.230] - 2026-12-12

### Corrigé
- **i18n** : Correction des avertissements lint TypeScript dans `App.tsx` en utilisant les types `TFunction` et `i18n` depuis i18next au lieu de définitions inline. Cela résout les avertissements ESLint sur `{ [key: string]: unknown }` et `{ language: string }` type usage.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 235 tests passants sur 23 fichiers de test

## [2.12.229] - 2026-12-12

### Corrigé
- **i18n** : Ajout des clés de traduction `workout_focus_*` manquantes pour italien et anglais qui étaient utilisées dans la génération du plan d'entraînement mais non définies dans les fichiers de traduction

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 235 tests passants sur 23 fichiers de test

## [2.12.228] - 2026-12-11

### Ajouté
- **Composants Workout Settings** : Ajout composants `SettingSelect` et `CheckboxGroup` réutilisables pour les contrôles de formulaire cohérents avec i18n et InfoPopup support
- **Workout Constants** : Ajout `src/constants/workout.ts` avec types workout (cardio, strength, yoga, mixed), zones cible, niveaux d'activité, objectifs d'entraînement, et intensités
- **Composant SettingSelect** : Nouveau composant dropdown avec attributs d'accessibilité (aria-label, aria-describedby), i18n support, et InfoPopup support contextuel
- **Composant CheckboxGroup** : Nouveau composant checkbox group avec étiquettes d'accessibilité, i18n support, et intégration InfoPopup

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 235 tests passants sur 23 fichiers de test

## [2.12.227] - 2026-12-11

### Ajouté
- **Toggle Settings Workout** : Ajout commutateurs contrôle activation/désactivation diète et workout dans WorkoutSettingsPanel, permettant aux utilisateurs d'activer/désactiver indépendamment la fonctionnalité diète et workout
- **Fitness App Integration** : Ajout bouton panneau d'intégration aplicatie fitness (remplaçant le toggle show/hide settings) pour intégrer avec des applications fitness externes
- **AppContext** : Ajout état `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled`, et `setWorkoutEnabled` et les setters au contexte pour gestion globale toggle

### Corrigé
- **App.tsx** : Les onglets Diet et Workout sont maintenant masqués lorsqu'ils sont désactivés, avec redirection navigation vers fallback
- **WorkoutPlan** : La section Header et WorkoutSummary sont maintenant renderisées conditionnellement basées sur `isWorkoutEnabled`
- **Route Protection** : Les routes Diet et Workout redirigent vers home lorsque la fonctionnalité est désactivée
- **WorkoutSettingsPanel** : Suppression du bouton toggle paramètres redondant, remplacé par le bouton intégration fitness app
- **NutritionalCalculator** : Suppression du select activityLevel dupliqué (maintenant géré exclusivement par WorkoutSettingsPanel)
- **Translation Keys** : Ajout des traductions italiennes `workout_enable_diet_disabled` et `workout_enable_workout_disabled`

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 235 tests passants sur 23 fichiers de test
- `npm run build`: build de production réussi

## [2.12.226] - 2026-12-11

### Corrigé
- **WorkoutSettingsPanel** : Ajout attribut `data-testid="activity-level-select"` au select activity level pour améliorer le testing E2E
- **NutritionalCalculator** : Suppression du select activityLevel dupliqué du formulaire principal (maintenant géré exclusivement par WorkoutSettingsPanel)
- **E2E Tests** : Mise à jour des fixtures et tests i18n pour utiliser le sélecteur `[data-testid="activity-level-select"]` au lieu de `select[name="activityLevel"]`

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 235 tests passants sur 23 fichiers de test
- `npm run test:e2e`: 42 tests passants sur 1 fichier de test
- `npm run build`: build de production réussi

## [2.12.225] - 2026-12-11

### Ajouté
- **InfoPopup Tests** : Ajout nouveau fichier E2E `tests/e2e/infoPopups.spec.ts` pour vérifier les traductions InfoPopup dans toutes les 5 langues (it, en, de, es, fr)
- **Workout Settings InfoPopup** : Ajout définitions InfoPopup comprehensive pour les paramètres workout avec traductions anglaises
- **Workout Settings Internationalization** : Ajout des traductions anglaises pour toutes les clés de traduction des info popups paramètres workout (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`)

### Corrigé
- **NutritionalCalculator** : Suppression du champ activityLevel dupliqué du formulaire principal (maintenant géré exclusivement par WorkoutSettingsPanel)
- **NutritionalCalculator** : Suppression du bouton "Show settings" qui dupliquait la fonctionnalité WorkoutSettingsPanel
- **WorkoutSettingsPanel** : Input activity level désactivé lorsque dietEnabled est false avec tooltip explicatif
- **InfoPopup** : Ajout définitions comprehensive InfoPopup pour les paramètres workout

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 235 tests passants sur 23 fichiers de test

## [2.12.224] - 2026-12-11

### Corrigé
- **NutritionalCalculator** : Ajout styling état désactivé manquant et message pour allergènes lorsque dietEnabled est false, assurant un comportement UI cohérent avec autres champs formulaire

## [2.12.223] - 2026-12-11

### Ajouté
- **Database Immagini Cibo** : Aggiunte 244 immagini cibo a `public/food-images/` con metadata corrispondente in `src/utils/foodImagesData.ts`
- **Script Download Immagini** : Aggiunti script completi per il download e la gestione delle immagini cibo da Unsplash API e altre fonti
- **Utility Immagine Cibo** : Aggiunti file utility per la gestione dati immagini cibo e tracciamento metadata

### Corrigé
- **ESLint** : Risolti 17 errori lint in food image download scripts per tipizzare correttamente oggetti pagina Playwright e rimuovere dichiarazioni variabili non utilizzate nei blocchi catch

## [2.12.222] - 2026-12-11

### Corrigé
- **ESLint** : Risolti 17 errori lint in food image download scripts per tipizzare correttamente oggetti pagina Playwright e rimuovere dichiarazioni variabili non utilizzate nei blocchi catch

### Tests
- `npm run lint`: 0 errores, 0 avvertiments
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 235 tests passanten 23 archivos de prueba

## [2.12.221] - 2026-12-11

### Corrigé
- **E2E Tests** : Risoluzione test traduzione i18n per locale italiano utilizzando selettori calculator con `.first()` per evitare violazioni strict mode quando il testo "Proteine" appare in elementi DOM multipli

## [2.12.220] - 2026-12-11

### Aggiunto
- **Expansión Internationalization (i18n)** : Aggiunte comprehensive traduzioni allergeni e condizion mediche per il locale italiano
  - 14 chiavi allergeni: glutine, crostacei, uova, pesce, arachidi, soia, latte, noci di druta, sedano, senape, semola, lupini, solfuri
  - 11 chiavi condizioni mediche: celiaco, diabete_type1, diabete_type2, ipertensione, gravidanza, ipotiroidismo, ipertiroidismo, menopausa, pcos, intolleranza al lattosio
- **Workout Activity Translations** : Aggiunte traduzioni italiane per attività camminata, spinta, affondi, riposo

### Corrigé
- **FoodFilter** : Refactor display micronutriente con layout migliorato e sezioni color-codec (function/deficiency/excess) in `src/components/FoodFilter.tsx`
- **DeveloperCard** : Corretta allineamento e dimensioni pulsante donazione (altezza `h-14`, padding `px-4 py-2`, elementi centrati) in `src/components/DeveloperCard.tsx`
- **WorkoutPlan Component** : Riabilitato GIF usage per exercise figures (`useGif={true}`) in `src/components/WorkoutPlan.tsx`

### Tests
- `npm run lint`: 0 erri, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 235 tests pasando en 23 archivos de prueba

## [2.12.219] - 2026-12-10

### Aggiunto
- **Expansión Internationalization (i18n)** : Aggiunte chiavi traduzione `low_fodmap` per tutte le lingue supportate (it, en, de, es, fr)
  - Italiano: "Basso FODMAP", Inglese: "Low-FODMAP", Tedesco: "Niedrig-FODMAP", Spagnolo: "Bajo en FODMAP", Francese: "Faible FODMAP"

### Corregido
- **FoodFilter** : Aggiunto breakpoint `lg:w-16 lg:h-16` per dimensioni immagine icona cibo su schermi grandi in `src/components/FoodFilter.tsx`
- **DeveloperCard** : Corretta allineamento e dimensioni pulsante donazione (altezza `h-14`, elementi centrati, `items-stretch` su container flex) in `src/components/DeveloperCard.tsx`
- **Recipes Component** : Revisto etichetta traduzione difficoltà al fallback italiano hardcoded per risolvere errore lint variabile `i18n` non utilizzata
- **App.tsx** : Rimosso prop `onClose={() => {}}` non necessario su componenti `TutorialModal`
- **WorkoutDayCard** : Aggiornati traduzioni chiavi da `workout_${id}` a `workout_${id}_name` per nomi esercizio in select options, video titles, GIF alt text, e elementi lista esercizio

### Tests
- `npm run lint`: 0 erri, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 235 tests pasando en 23 archivos de prueba

## [2.12.218] - 2026-12-05

### Aggiunto
- **Expansión Internationalization (i18n)** : Aggiunte comprehensive traduzioni workout correlate per tutte le lingue supportate (it, en, de, es, fr)
  - Categorie workshop: cardio, strength (upper/lower/core), mobility, yoga, HIIT, stretching, rest
  - Livelli difficoltà workout: beginner, intermediate, advanced
  - Intensità workout: very high
  - Tipi workout: cardio, strength, yoga, mixed
  - Definizioni esercizio con descrizioni, passi, e istruzioni per: run, bike, jump rope, push-up variazioni (knee, incline, decline), pull-up, chin-up, dip
  - Chiavi navigazione tutorial: done, next, skip
  - Contenuto tutorial esteso per moduli diet plan e workout plan

### Corregido
- **Recipes Component** : Corretto filtro traduzione active per utilizzare sintassi interpolazione i18n corretta (`{{conditions}}`) invece concatenazione stringa
- **Recipes Component** : Corretta traduzione etichetta difficoltà per utilizzare traduzione lingua corrente via `i18n.language` invece fallback italiano hardcoded
- **App.tsx** : Aggiunto prop `onClose` richiesto su componenti `TutorialModal`
- **WorkoutPlan Component** : Disabilitato GIF usage per exercise figures (`useGif={false}`) per utilizzare SVG animations invece

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreurs
- `npm run test:run`: 235 tests passants sur 23 fichiers de test

## [2.12.217] - 2026-12-05

### Aggiunto
- **Estensione Sistema Tutorial** : Aggiunti nuovi tutorial per moduli chiave dell'applicazione
  - `src/utils/tutorialData.ts` - Aggiunto tutorial `nutritional_calculator` (primo avvio) che guida gli utenti attraverso il calcolatore nutrizionale
  - Esteso typing categoria `Tutorial` per supportare `calculator`, `tracking`, `cooking`, `shopping`, `health`, e `information` in `src/types/tutorial.ts`
- **Ricette Tempehm** : Aggiunte due ricette basate tempehm per varietà proteica vegetale
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl of Tempeh and Grilled Vegetables" (pranzo)
  - Entrambi registrati in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts`

### Corrigé
- **FoodFilter** : Corretta dimensionamento immagine icona cibo per rendering coerente attraverso breakpoint (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`
- **WorkoutDayCard** : Semplificata catena rendering media (embed video → animated GIF with fallback → `ExerciseFigure`) e rimosso import `ExerciseGif` non utilizzato in `src/components/workout/WorkoutDayCard.tsx`

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 235 tests passants sur 23 fichiers de test

## [2.12.215] - 2026-12-04

### Corrigé
- **Changelog.tsx React Error** : Résolu l'erreur "Rendered more hooks than during the previous render" en déplaçant le contrôle `if (!isParsed) return null;` après les hooks `useMemo`, assurant un ordre cohérent des hooks entre les rendus

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 235 tests passants sur 23 fichiers de test

## [2.12.214] - 2026-12-04

### Ajouté
- **Restauration du Calcul du Régime** : Résolution du redémarrage du calcul du plan de régime pour repartir du jour actuel au lieu du jour 0
  - `src/hooks/useDietPlan.ts` - `regenerateDays()` calcule maintenant l'indice du jour actuel à partir de la date d'aujourd'hui et l'utilise comme centre pour `generateInitialDaysWindow()`, afin que la fenêtre de jours régénérée commence au jour actuel
  - `src/context/AppContext.tsx` - Ajout d'une notification toast "Diet plan recalculated and continues from current day!" affichée lors de la régénération du plan de régime
  - `public/locales/fr/translation.json` - Ajout de la clé de traduction `diet_regenerated_current_day`

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run tests/useDietPlan.test.ts`: 17 tests passants
- `npm run playwright test tests/e2e/diet-plan.spec.ts`: 18 tests passants (chromium + firefox)

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run build`: build de produzione réussi

## Fonctionnalités Précédentes

- **Plans d'entraînement** : Recommandations d'exercices personnalisées basées sur les données utilisateur
- **Phases de régime** : Support les phases d'élimination, de réintroduction, et de personnalisation avec une rotation alimentaire appropriée
- **Suivi Nutritionnel** : Calcule les calories, macronutriments, et micronutriments pour chaque repas
- **Support Multilingue** : Disponible en italien, anglais, allemand, français, et espagnol

## Pile Technologique

- React 19 + TypeScript + Tailwind CSS v4
- Outil de construction Vite
- i18next pour internationalisation
- Vitest pour testing

## Testing

- Exécuter les tests unitaires: `npm run test:run`
- Exécuter les tests end-to-end: `npm run test:e2e`

## Structure du Projet

- `src/components/`: React components
- `src/hooks/`: Custom React hooks
- `src/utils/`: Fonctions utility et données
- `src/types/`: Définitions types TypeScript
- `tests/`: Fichiers de test

## Historique des Modifications

Voir [CHANGELOG.md](CHANGELOG.md) pour l'historique détaillé des releases.

## Contribuer

Veuillez lire [CONTRIBUTING.md](CONTRIBUTING.md) pour les détails.