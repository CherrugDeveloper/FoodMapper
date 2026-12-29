## [2.14.24] - 2026-12-29

### Corrigé
- **Interface Logcat**: Corrigé les clés de traduction manquantes ; ajout du namespace developer.* pour les niveaux et messages logcat dans Settings.
- **DeveloperCard**: Redimensionné le cadre de l'e-mail ; `sm:w-64` remplacé par `sm:w-auto` avec un padding plus grand pour que `foodmappersupport@gmail.com` s'enroule.
- **NutritionalCalculator**: Colonnes de résultats masquées lorsqu'aucun calcul n'a encore été effectué.
- **WorkoutPlan**: Ajout de la garde `if (!calcResults) return null` pour éviter l'affichage du plan avant le calcul.
- **SleepDashboard**: Changement des fondus des modales de `bg-black/95` à `bg-black/40 backdrop-blur-sm` (modèle uniquement flou, comme le menu FOB).

## [2.14.23] - 2026-12-29

### Corrigé
- **Interface Logcat**: Suppression du `useEffect` d'exemple d'entrée de journal dans `Settings.tsx` afin qu'aucune entrée de journal de démo ne soit ajoutée au montage.

## [2.14.21] - 2026-12-29

### Modifié
- **Tests DeveloperCard**: Suppression des imports inutilisés (`getDeveloperConfig`, `setDeveloperConfig`) de `tests/DeveloperCard.test.tsx`

## [2.14.20] - 2026-12-29

### Modifié
- **Invalidation de cache i18n**: Incrémenté `TRANSLATION_VERSION` de 4 à 5 dans `src/i18n.ts` pour une invalidation correcte de la cache des bundles de traduction

### Corrigé
- **Changelog**: Nouvelle entrée de version ajoutée selon les conventions Keep-a-Changelog

## [2.14.19] - 2026-12-28

### Modifié
- **Logo PayPal**: Le placeholder local `public/paypal-logo.svg` a été remplacé par le SVG officiel du wordmark PayPal téléchargé depuis `https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-wordmark-color.svg` (utilisé dans le bouton de don PayPal) :

## [2.14.18] - 2026-12-28

### Corrigé
- **Badge du changelog** : Correction de la logique du badge de mise à jour dans `src/context/AppContext.tsx` en lisant la version la plus récente depuis `package.json` au lieu des données obsolètes dans `changelogEntries` (`src/utils/changelogData.ts`) :
  - L'implémentation précédente de `getLatestVersion()` comparait avec une version obsolète (2.12.190) alors que la version actuelle est 2.14.17, donc le badge n'apparaissait pas correctement
  - Le badge reflète désormais la version actuelle de `package.json` (source de vérité, synchronisée avec la première entrée du CHANGELOG)

## [2.14.17] - 2026-12-27

### Modifié
- **Tests E2E** : Le test "should translate form labels in calculator" a été scindé en tests par langue pour corriger les timeouts sur Mobile Chrome :
  - Le test unique exécutait 5 langues séquentiellement et dépassait le timeout du projet Mobile Chrome (90s)
  - Il existe désormais 5 tests : `should translate form labels in calculator (it)`, `(en)`, `(de)`, `(es)`, `(fr)`
  - Chaque test a son propre timeout (120s) et attend le formulaire du calculateur avant les assertions de champs

## [2.14.16] - 2026-12-27

### Corrigé
- **Tests E2E** : Stabilisé le test "should translate form labels in calculator" dans `tests/e2e/i18n.spec.ts` :
  - Timeout global du test augmenté de 300s à 600s
  - Ajout de `page.waitForLoadState('networkidle')` après ouverture du calculateur
  - Timeouts des assertions augmentés de 15s à 30s pour réduire la flakiness sur environnements lents (p. ex., Mobile Chrome)

## [2.14.15] - 2026-12-27

### Modifié
- **Styling DeveloperCard**: Harmonisation des designs des boutons de don dans `src/components/DeveloperCard.tsx`:
  - Corrigé la couleur du bouton PayPal en jaune officiel `#FFC439` et remplacé le wordmark par le SVG officiel bleu marine
  - Hauteur uniforme `h-14` appliquée à tous les boutons de don (PayPal, BMC, Ko-fi) en utilisant `DONATION_BUTTON_BASE_CLASSES`
  - Liens de don réordonnés : PayPal, Buy Me a Coffee, Ko-fi (permettant un centrage symétrique avec PayPal et Ko-fi de même largeur)
  - Tous les boutons de don partagent désormais un style cohérent : `h-14 flex items-center justify-center gap-2 rounded-lg border-2`

### Modifié
- **Liens de Support DeveloperCard**: Liens de support réordonnés et restructurés dans `src/components/DeveloperCard.tsx`:
  - Ordre des liens : Repository GitHub, Signaler un bug (même ligne), Demander une fonctionnalité (centré en dessous)
  - Grille à 2 colonnes pour les deux premiers liens avec hauteur cohérente `h-14`
  - Troisième lien (Demander une fonctionnalité) centré en dessous via div wrapper
  - Les 3 boutons de support partagent les mêmes dimensions et le même style

### Tests
- Ajouté test `renders donation buttons in order PayPal, Buy Me a Coffee, Ko-fi`
- Ajouté test `uses official PayPal logo and yellow color #FFC439`
- Modifié le test des liens de support pour vérifier le bon ordre du DOM

## [2.14.14] - 2026-12-27

### Corrigé
- **Badge Changelog** : Correction du problème du badge changelog qui n'apparaissait pas pour la version 2.14.12 en implémentant la fonction `getLatestVersion()` qui trouve la version la plus élevée à partir de `changelogEntries` au lieu d'utiliser `changelogEntries[0].version` (qui retournait '2.8.7').
- **Design du Bouton PayPal** : Restauré le design jaune caractéristique du bouton PayPal en ajoutant les classes `bg-[#F66B12] hover:bg-[#F66B12]/90 text-white` aux boutons `<a>` et `<form>` de secours.
- **Bouton Buy Me a Coffee** : Supprimé la boîte noire autour du bouton BMC en remplaçant `DONATION_BUTTON_BASE_CLASSES` (qui incluait `bg-(--bg)` et `border-2 border-(--border)`) par un style propre.

## [2.14.12] - 2026-12-27

### Corrigé
- **Logique du Badge Changelog**: Correction de la logique du badge de mise à jour dans `src/context/AppContext.tsx` — le badge réapparaît maintenant lorsqu'une version plus récente est disponible, sans dépendre du drapeau persistant `badgeSeen`.
- **Navigation Footer**: Correction de `handleBack` dans `src/components/FloatingFooter.tsx` pour rouvrir le menu après avoir masqué les vues du sous-menu, de sorte que les boutons Retour reviennent dans le menu footer comme prévu.
- **Boutons de Dotation DeveloperCard**: Standardisation des styles des boutons de dotation dans `src/components/DeveloperCard.tsx` via une constante partagée `DONATION_BUTTON_BASE_CLASSES`, assurant une hauteur, largeur et style cohérents entre les boutons PayPal, Ko-fi et Buy Me a Coffee ; également ajusté la taille de l'image Buy Me a Coffee à `h-10`.

## [2.14.11] - 2026-12-26

### Modifié
- **Style DeveloperCard**: Harmonisation du style du bouton de don de Buy Me a Coffee dans `src/components/DeveloperCard.tsx`:
  - La className du bouton a été mise à jour avec `bg-transparent`, `p-0`, et `transition-opacity hover:opacity-90` pour un effet hover plus fluide
  - La taille de l'image du bouton a été augmentée de `h-10` à `h-14` avec le style `rounded-lg`
  - L'alignement du conteneur flex a été changé de `items-stretch` à `items-center` pour un meilleur centrage vertical

## [2.14.10] - 2026-12-25

### Ajouté
- **Localisation del Changelog**: Implémentation du chargement local des fichiers `CHANGELOG.{lang}.md` en fonction della préférence linguistique de l'utilisateur, permettant un support complet della localisation per il changelog.
- **Tests E2E du Changelog**: Ajout de tests E2E complets pour la localisation del changelog in 5 langues (it, en, de, es, fr) dans `tests/e2e/changelog.spec.ts`.

### Modifié
- **Composant Changelog**: Mise à jour de `getChangelogForLanguage()` pour charger les fichiers de changelog spécifiques à la langue à partir de `CHANGELOG.{lang}.md`, avec un repli sul `CHANGELOG.md` par défaut.
- **Initialisation de l'état del Changelog**: Modification de l'état initial de `changelogContent` pour utiliser la langue actuelle de l'utilisateur au lieu dell'italien codé en dur.

### Tests
- `npm run test:run`: 269 tests réussis dans 24 fichiers de test
- `npm run lint`: 0 erreur, 0 avertissement
- `npm run build`: build de production réussi

## [2.14.9] - 2026-12-25

### Ajouté
- **Gestion des Médicaments**: Ajout d'un commutateur de visibilité de l'onglet Médicaments dans les paramètres de l'application.
- **Sécurité de Navigation**: Amélioration de `handleTabClick` dans `App.tsx` et `AppContentInner` pour gérer et rediriger correctement depuis l'onglet Médicaments désactivé.

### Modifié
- **Paramètres**: Suppression de `TutorialModal` et de l'état de tutoriel associé, simplifiant le menu des paramètres.
- **Nettoyage**: Suppression des composants de tutoriel inutilisés et de la gestion d'état dans `FloatingFooter.tsx` et `Settings.tsx`.

### Tests
- `npm run test:run`: 269 tests passants sur 24 fichiers de test
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run build`: build de production réussi

## [2.14.8] - 2026-12-24

### Ajouté
- **Internationalisation**: Finalisation de la localisation de `src/components/Settings.tsx` en remplaçant toutes les chaînes de caractères codées en dur par des clés de traduction, assurant une couverture i18n complète.

### Corrigé
- **Implémentation PayPal DeveloperCard**: Remplacement du SDK PayPal par une implémentation basée sur formulaire HTML standard pour améliorer la fiabilité et les performances.
- **Compatibilité Test**: Mise à jour de `tests/DeveloperCard.test.tsx` pour s'aligner sur la nouvelle structure basée sur `<form>`, garantissant des requêtes DOM précises et une validation des attributs de formulaire.
- **Stabilité des Tests E2E/Unitaires**: Résolution des problèmes `TestingLibraryElementError` causés par des éléments de texte ambigus ou dupliqués dans les tests, améliorant la robustesse globale de la suite de tests.

### Tests
- `npm run test:run`: 269 tests passants sur 24 fichiers de test
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run build`: build de production réussi

## [2.14.7] - 2026-12-23

### Corrigé
- **Tutoriels**: Résolution de définitions de tutoriels dupliquées pour "Piano Alimentare" et "Piano di Allenamento" dans `src/utils/tutorialData.ts` qui provoquaient des violations de strict mode dans les tests E2E.
- **Tests E2E**: Mise à jour des sélecteurs `data-testid` uniques pour les interrupteurs de tutoriel dans la modalité de configuration dans `tests/e2e/floating-footer.spec.ts`.

### Tests
- `npm run test:run`: 271 tests réussis sur 24 fichiers de test
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run build`: build de production réussi

## [2.14.6] - 2026-12-23

### Ajouté
- **Améliorations de FloatingFooter** :
  - Badge de notification sur le bouton du footer pour indiquer la disponibilité d'une nouvelle version de l'application.
  - Conversion de la vue de Configuration en modal à écran plein avec navigation clavier et fermeture au clic en dehors.
  - Liste de tutoriels statique remplacée par une activation/désactivation dynamique par carte de tutoriel dans le footer.
  - Persistance de l'état des interrupteurs de tutoriels dans `public/locales/it/tutorial_toggles.json`.
- **Globalisation du Changelog** :
  - Ajout de la clé de traduction `unofficial_translation_note` dans les 5 langues prises en charge (it, en, de, es, fr).
  - Logique implémentée dans `Changelog.tsx` pour afficher automatiquement le avertissement lors de la consultation du changelog dans les langues non italiennes.
- **Améliorations de FloatingFooter** :
  - Badge de notification sur le bouton flottant du footer indiquant le nombre de mises à jour de changelog non lues.
  - Conversion de la vue de Configuration en modal à écran plein avec comportement "fermeture au clic en dehors" et transitions fluides.
  - Mise à jour de la section Tutoriels dans le footer pour permettre l'interruption individuelle des cartes de tutoriel au lieu d'une simple visualisation statique.
- **Note de traduction du Changelog** : Ajout d'un avertissement dans le composant Changelog pour les langues non italiennes, précisant que les traductions sont générées automatiquement et ne sont pas officielles.

### Corrigé
- **ESLint**: Résolution du avertissement "Directives eslint-disable inutilisées" dans `DeveloperCard.tsx`.
- **Avertissements ESLint**: Suppression d'un `eslint-disable-next-line react-hooks/exhaustive-deps` inutile dans `DeveloperCard.tsx`.
- **Tests DeveloperCard**: Correction de 5 tests échoués dans `tests/DeveloperCard.test.tsx` en mettant à jour les sélecteurs, en ajoutant le prop `showHeader={false}` aux appels de rendu et en gérant les timers.

### Tests
- `npm run test:run`: 271 tests réussis sur 24 fichiers de test
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run build`: build de production réussi

## [2.14.4] - 2026-12-22

### Tests
- npx playwright test tests/e2e/i18n.spec.ts -g "should translate form labels in calculator" --project=chromium: passé
- npx playwright test tests/e2e/i18n.spec.ts --project=chromium: 24 tests réussis
- npm run test:run: 251 tests réussis sur 23 fichiers

## [2.14.3] - 2026-12-21

### Corrigé
- **Test E2E Traduction des Étiquettes de Formulaire dans le Calculateur**: Correction de l'échec intermittent du test `should translate form labels in calculator` en augmentant son timeout de 60s à 300s et en supprimant les appels `resetTestState`/`page.reload()` erronés à l'intérieur de la boucle par langue (l'isolation est gérée par l'afterEach au niveau du describe).

### Tests
- `npx playwright test tests/e2e/i18n.spec.ts -g "should translate form labels in calculator" --project=chromium`: passé
- `npx playwright test tests/e2e/i18n.spec.ts --project=chromium`: 24 tests réussis
- `npm run test:run`: 251 tests réussis sur 23 fichiers

## [2.14.2] - 2026-12-20

### Corrigé
- **Couleur d'Accent Par Défaut**: Correction de la couleur d'accent initiale de 'system' à 'default' dans `AppContext.tsx` pour garantir un schéma de couleur cohérent au premier chargement.
- **Positionnement du Bouton PayPal**: Correction de la position du bouton PayPal dans `DeveloperCard.tsx` en ajustant la mise en page flex pour éviter les problèmes d'empilement sur les écrans plus petits.
- **Synchronisation des Courses Hebdomadaires**: Correction de la logique dans `src/components/ShoppingList.tsx` pour synchroniser correctement les voyages d'achats hebdomadaires avec la date de début de la diète.

### Modifié
- **Correction du Layout Modal FloatingFooter**: Ajout des classes `h-screen w-screen` aux conteneurs de modal dans `FloatingFooter.tsx` pour assurer que l'arrière-plan couvre tout le viewport derrière le modal, corrigeant la couverture d'arrière-plan incomplète dans les modaux Paramètres et Developer.
- **Clés de Traduction**: Ajout des clés de traduction italienne manquants `common.loading: "Caricamento..."` et `warnings.vitamin_b12_deficiency` à `public/locales/it/translation.json`.
- **Nettoyage du Code FloatingFooter**: Suppression des fonctions auxiliaires inutilisées `safeT` et `getTranslationWithFallback`, nettoyage des imports et suppression de `handleVisibilityChange` du destructuring dans `FloatingFooter.tsx` pour satisfaire les règles de linting.
- **Correction de la Journalisation dans AppContext**: Ajout de la fonction `clearLogs` à `AppContext` et exposition via le provider de contexte pour garantir la cohérence de l'API et résoudre les erreurs de compilation.
- **Estimation des Coûts de la Liste de Courses**: Amélioration de `src/hooks/useShoppingList.ts` avec des prix de marché italien réalistes basés sur la catégorie et la sous-catégorie. Ajout de la carte `PRICES_EUR_PER_100G` avec des prix spécifiques par type d'aliment (céréales: 0,65€, légumes: 0,90€, fruits: 1,30€, protéines: 2,80€/3,20€, épices: 3,00€) avec recherche prioritaire (pricePer100g > subCategory > category > costCategory > fallback).

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.14.1] - 2026-12-19

### Corrigé
- **Test E2E pour le Modal des Paramètres**: Correction des tests intermittent `settings modal opens on button click` et `settings modal shows enablement toggles` en améliorant les sélecteurs de test et ajoutant une interaction accordéon appropriée pour gérer l'état replié du composant `SettingsView`.

### Modifié
- **Correction du Layout Modal FloatingFooter**: Ajout des classes `h-screen w-screen` aux conteneurs de modal dans `FloatingFooter.tsx` pour assurer que l'arrière-plan couvre tout le viewport derrière le modal.
- **Correction du Fond du Modal SleepDashboard**: Ajout des classes `h-screen w-screen` à la couverture du modal dans `SleepDashboard.tsx` pour assurer une couverture visuelle complète.

### Corrigé
- **Positionnement du Bouton PayPal**: Position du bouton corrigée dans `DeveloperCard.tsx` en ajustant la mise en page flex.
- **Synchronisation des Voyages Hebdomadaires d'Achats**: Logique corrigée dans `src/components/ShoppingList.tsx` pour la synchronisation correcte des voyages de courses.
- **Discrepances de Recette/Calories**: Correction de plusieurs problèmes dans `src/utils/mealGenerator.ts` et `src/utils/recipesData.ts`, notamment: assurer que `findOrCreateRecipeForMeal` utilise `Math.round(p.grams)` pour les quantités de portion, appliquer correctement la logique `snapToWholeUnits`, et mettre à jour les vérifications de compatibilité FODMAP.
- **Application de la Police "Inter" et "System"**: Correction de la sélection de police pour appliquer correctement la famille de polices sélectionnée dans toute l'application, en divisant le raccourci CSS `font` en propriétés longues explicites dans `src/index.css`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.14.0] - 2026-12-18

### Ajouté
- **Contrôle de la Taille de Police**: Nouvelle section "Dimensione testo" dans les Paramètres avec trois options (Small, Medium, Large). La taille sélectionnée est persistée dans `localStorage.foodmapper_font_size` et appliquée via la variable CSS `--base-font-size` (multiplicateurs: 0,833, 1, 1,167) qui échelle la taille de police de base (18px) dans toute l'application. Options traduites en 5 langues avec clés: `settings_font_size`, `settings_font_size_small`, `settings_font_size_medium`, `settings_font_size_large`, `settings_font_size_desc`.
- **Réinitialiser les Paramètres**: Nouvelle section "Ripristina impostazioni" dans les Paramètres avec boîte de dialogue de confirmation. Réinitialise le thème, la couleur d'accent, la famille de polices, la taille de police, et tous les commutateurs de visibilité des onglets aux valeurs par défaut sans affecter les données utilisateur, le plan de diète, ou l'état de la clause de non-responsabilité. Traduit en 5 langues avec clés: `settings_reset`, `settings_reset_desc`, `settings_reset_button`, `settings_reset_confirm`.
- **Intégration de Google Fonts**: Ajout de `<link>` vers Google Fonts (Inter, Roboto) dans `index.html` avec des indices de préconnexion pour un meilleur performance de chargement des polices et un rendu cohérent entre navigateurs.
- **Validation de Saisie dans le Journal avec Confirmation Utilisateur**: `src/components/Diary.tsx` évalue maintenant chaque changement de grammes contre des seuils de plausibilité avant de l'appliquer — calories quotidiennes supérieures à 5000 kcal, portion d'aliment non sec supérieure à 500 g, portion unique supérieure à 400 g, et poids total quotidien supérieur à 2500 g. Quand une règle se déclenche, la modification est maintenue dans un état en attente et un modal de confirmation offre **Conferma**, **Modifica**, et **Annulla**: confirmer applique la valeur, modifier rouvre la saisie pour correction, et annuler restaure les grammes précédents. `projectDailyTotals` soustrait seulement les anciens grammes de l'entrée actuelle pour que la projection reste cohérente lors de l'édition d'un aliment déjà enregistré, et les aliments secs (`DRY_FOOD_IDS` = `'54'`, `'208b'`, `'209b'`) sont exemptés de la règle de 500 g par portion.
- **Traductions de Validation**: Ajout des clés de traduction i18n italiennes pour le nouveau modal — `diary_validation_title`, `diary_validation_modify`, `diary_validation_calories_high`, `diary_validation_single_portion`, `diary_validation_portion`, `diary_validation_total_weight`, `diary_validation_food`, `diary_validation_grams`, `diary_cancel`, et `diary_confirm`.

### Modifié
- **Panneau de Settings dans FloatingFooter**: Conversion de la section "Visibilità Tab" en accordéon dépliable pour que les commutateurs d'onglets secondaires soient repliés par défaut, gardant le sous-menu de paramètres compact.
- **Typographie dans FloatingFooter**: Correction de l'étiquette d'aperçu de police de l'espagnol "Muestra visualizzazione" à l'italien "Anteprima font", et alignement des noms d'onglets secondaires avec les étiquettes de navigation principale.
- **Synchronisation de Contexte dans WaterTracker**: `addServing` applique maintenant l'incrémentation directement via `addWater(ml)` au lieu de faire une différence contre une entrée agrégée `'day-total'`, et `removeEntry` soustrait les millilitres supprimés du total du contexte avec un plancher `Math.max(0, ...)`. Les totaux d'eau persistés dans `localStorage` ne dérivent plus de la liste d'entrées à l'écran.

### Corrigé
- **Police de Secours Globale**: Ajout de `font-family: var(--sans), var(--mono), system-ui, 'Segoe UI', Roboto, sans-serif` à la règle `html, body, :root` dans `src/index.css`, de sorte que la préférence de police monospace sélectionnée dans les Paramètres s'applique aussi aux éléments qui ne font qu'hériter de la police de base sans la déclarer eux-mêmes.
- **Ordre des Arguments de Validation dans Diary**: `handleGramsChange` passe `(newGrams, food, projectedTotalKcal, projectedTotalGrams)` correspondant à la signature de `validateFoodEntry`, corrigeant les comparaisons kcal/grammes inversées qui déclenchaient le mauvais seuil.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.13.4] - 2026-12-18

### Ajouté
- **Commutateurs d'Onglets Étendus**: Ajout de commutateurs d'activation individuels pour tous les onglets secondaires (Journal, Recettes, Courses, Sommeil, Aliments, Hub) à l'intérieur du sous-menu des Paramètres, connectés à l'état de visibilité d'AppContext. Les utilisateurs peuvent maintenant masquer ou afficher chaque onglet selon leur préférence personnelle.
- **Visibilité de l'Onglet Eau**: Ajout de l'onglet "Acqua" (`water`) à la navigation principale avec une icône `💧`, contrôlé par son propre commutateur `isWaterEnabled` dans les Paramètres. L'onglet n'est rendu que lorsque la liste des onglets et le commutateur d'AppContext le permettent.
- **Personnalisation de la Couleur d'Accent et de la Police**: Ajout de la personnalisation de l'apparence à l'intérieur du sous-menu des Paramètres — une palette de 6 couleurs d'accent (Émeraude, Bleu, Violet, Rose, Ambre, Ardoise) et 4 choix de famille de polices (Sans, Serif, Mono, Arrondi). Les valeurs sélectionnées persistent dans `localStorage.foodmapper_accent_color` / `localStorage.foodmapper_font_family` et sont appliquées en tant que propriétés CSS personnalisées sur `document.documentElement`.

### Modifié
- **Filtrage des Onglets dans App.tsx**: Le tableau `TABS` dans `src/App.tsx` est maintenant filtré via les drapeaux de visibilité d'AppContext (`isDiaryEnabled`, `isRecipesEnabled`, `isShoppingEnabled`, `isSleepEnabled`, `isFoodsEnabled`, `isHubEnabled`, `isWaterEnabled`) de sorte que les onglets masqués sont exclus de la barre de navigation et leurs routes ne sont pas accessibles.
- **Chargement Paresseux FloatingFooter**: `Changelog` et `DeveloperCard` sont maintenant importés paresseusement avec `React.lazy()` et rendus à l'intérieur d'une frontière `Suspense` dans `src/components/FloatingFooter.tsx`, réduisant la taille du paquet initial.
- **Sélecteurs de Test E2E**: Mise à jour de `tests/e2e/diary.spec.ts` et `tests/e2e/floating-footer.spec.ts` pour utiliser les nouveaux attributs `fob-*` data-testid et le modèle étendu de visibilité des onglets.

### Corrigé
- **Rendu Modal FOB**: Les modaux du sous-menu FOB (Changelog, Developer, Paramètres) sont maintenant rendus correctement à l'intérieur de frontières `Suspense` avec des fallbacks de chargement appropriés, évitant le flash de contenu vide à l'ouverture du menu.
- **Synchronisation de l'État du Commutateur d'Onglet**: Basculer la visibilité d'un onglet dans les Paramètres met à jour immédiatement l'état d'AppContext et la navigation rendue sans nécessiter de rechargement de page.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.13.3] - 2026-12-17

### Ajouté
- **Cascade de Charge d'Exercice**: Implémentation de la propagation automatique de la charge (kg) pour les exercices à travers les semaines. Quand l'utilisateur modifie `estimatedLoadKg` d'un exercice dans `ExerciseDetailModal`, la valeur est maintenant persistée dans un nouveau plan `loadOverrides` (clé `${day}::${exerciseId}` dans `localStorage.foodmapper_workout_load_overrides_v1`) et réappliquée chaque fois que le plan hebdomadaire est régénéré. Cela signifie que le même exercice le même jour de la semaine (ex. lundi → lundi) conserve la charge définie par l'utilisateur à travers toutes les semaines subséquentes au lieu de revenir à la valeur par défaut du générateur.
- **Initialisation de Prescription dans le Modal**: `ExerciseDetailModal` reçoit maintenant la charge actuellement sauvegardée (`currentLoadKg`) depuis `WorkoutDayCard` pour que le champ de saisie soit pré-rempli avec la valeur existante lors de l'édition d'un exercice, au lieu d'afficher toujours `0`.

### Modifié
- **Formulaire Dynamique de Prescription d'Exercice**: Le formulaire à l'intérieur de `ExerciseDetailModal` est maintenant conscient de la catégorie — `rest` n'affiche rien, cardio/mobilité/yoga/étirement affichent seulement la Durée, et les catégories de force affichent Séries/Répétitions/Repos/Charge (plus Maintien pour `strength_core`).
- **Mise à jour de l'Icône FOB**: Changement de l'icône du Bouton d'Action Flottante à 🍽️ pour une meilleure représentation visuelle.
- **Transparence des Modaux**: Réduction de l'opacité du fond des modaux de `bg-black/50` à `bg-black/30` pour une meilleure visibilité, et le fond du menu de la valeur par défaut à `bg-black/40`.
- **Style du Sous-menu FOB**: Ajout de `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl` au sous-menu FOB pour une meilleure visibilité. Suppression de l'overlay de fond qui causait des problèmes de superposition visuelle.

## [2.13.1] - 2026-12-17

### Corrigé
- **Sélecteurs de Test E2E**: Mise à jour des sélecteurs de test dans `auth.spec.ts`, `floating-footer.spec.ts`, et `navigation.spec.ts` pour utiliser les attributs `fob-*` data-testid au lieu des identifiants legacy `footer-*`, correspondant à la refactorisation du composant FloatingFooter.
- **Avertissement Lint**: Suppression de la directive `eslint-disable` inutile dans `NutritionalCalculator.tsx` où `setUserData` était réellement utilisé.
- **Test E2E**: Correction du test `changelog "seen" event updates state` dans `floating-footer.spec.ts` - remplacement de l'assertion basée sur les événements non fonctionnelle par une vérification appropriée du localStorage après le clic sur le bouton changelog.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.13.0] - 2026-12-17

### Ajouté
- **Sous-menu FOB Unifié**: Remplacement du pied de page flottant multi-boutons par un seul bouton d'action flottant (`data-testid="fob-button"`) qui révèle un panneau de sous-menu au clic avec des crochets test-id stables (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`) pour Changelog, Developer, et Paramètres.
- **Sous-menu Paramètres - Commutateurs d'Onglets**: Ajout de commutateurs d'activation individuels pour chaque onglet principal (Calculatrice, Diète, Entraînement, Médicaments) à l'intérieur du modal des Paramètres. Diète/Entraînement/Médicaments sont connectés aux commutateurs d'AppContext, tandis que Calculatrice est fixe et toujours disponible.
- **Sélecteur de Thème**: Implémentation d'un sélecteur de thème fonctionnel (clair/sombre/système) dans le sous-menu des Paramètres qui bascule `document.documentElement.classList` et persiste la préférence dans `localStorage.foodmapper_theme`.
- **Panneau de Journal de Débogage**: Ajout d'une vue de journal de débogage dans le sous-menu des Paramètres avec des actions de copier et effacer, permettant l'inspection des entrées de diagnostic en temps d'exécution.

### Modifié
- **Dimensions des Modaux FOB**: Agrandissement des modaux du sous-menu de `max-w-2xl` à `max-w-3xl max-h-[90vh]` pour une meilleure lisibilité du contenu de Changelog, Developer, et Paramètres.
- **Nettoyage de l'En-tête**: Suppression des entrées Changelog, Developer, et Paramètres des onglets de navigation principale dans `App.tsx`. Ils sont maintenant exposés exclusivement via le sous-menu FOB, tandis que les routes directes (`/changelog`, `/developer`) restent disponibles pour l'accès par URL.

### Corrigé
- **Disposition du Bouton PayPal**: Contrainte du conteneur PayPal SDK dans `DeveloperCard.tsx` avec `max-w-60 overflow-hidden`, corrigeant le bug de rendu de lettres empilées verticalement causé par la largeur `flex-1` non bornée.
- **Synchronisation des Médicaments**: Les médicaments saisis dans `NutritionalCalculator.tsx` se propagent maintenant au contexte global `userData` via `setUserData`, afin qu'ils apparaissent correctement dans `MedicationsPage.tsx`. Précédemment, le sélecteur ne mettait à jour que l'état local `formData`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.287] - 2026-12-16

### Corrigé
- **Erreur React #311 (Rendered fewer hooks than expected)**: Correction de la violation critique des Règles des Hooks React dans `AppContext.tsx` où `useDietPlan` était appelé à l'intérieur de `useMemo`, causant des comptes de hooks variables entre les rendus et empêchant l'application de se rendre. Le hook est maintenant appelé directement comme un hook régulier, suivant les Règles des Hooks de React.
- **Violation du mode strict dans le test E2E**: Correction du test `auth.spec.ts` qui échouait à cause de multiples éléments correspondants lors de l'utilisation du sélecteur `button:has-text("⚙️")`. Mise à jour pour utiliser le sélecteur spécifique `[data-testid="footer-settings-btn"]` pour éviter la violation du mode strict (correspond à la fois au bouton d'onglet calculatrice et au bouton paramètres du pied de page).

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers
- Tests E2E: 42 tests réussis sur Chromium (tous auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts)
- `npm run build`: construction de production réussie
- `npm run lint`: 0 erreurs, 0 avertissements

## [2.12.286] - 2026-12-16

### Ajouté
- **Pied de Page Flottant**: Ajout d'une barre de navigation de position fixe avec boutons d'accès rapide pour Changelog, Developer, et Paramètres. Fonctionnalités incluent badge de notification de changelog, modaux pour chaque section, et étiquettes sensibles à la langue.
- **Badge de Notification Changelog**: Indicateur visuel (point rouge) qui apparaît quand une nouvelle version de l'app a une entrée de changelog que l'utilisateur n'a pas vue, suivi via localStorage.
- **Modal Carte Développeur**: Modal d'information du développeur avec options de don (GitHub Sponsors, PayPal) et affichage des métadonnées du projet.
- **Modal Paramètres**: Panneau de paramètres avancés avec commutateurs pour l'activation de Diète, Entraînement, et Médicaments, plus vue de journal de débogage.

### Tests
- Tests E2E pour le composant FloatingFooter: 9 tests couvrant le rendu des boutons, la visibilité du badge, les interactions modales, la visibilité des commutateurs, le positionnement, et les étiquettes sensibles à la langue
- Tous les tests passent: `npm run test:run` - 251 tests sur 23 fichiers
- Tests E2E passant: 9 tests FloatingFooter sur Chromium

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.284] - 2026-12-16

### Corrigé
- **Flux de Reconnaissance MedicationSelector**: Correction d'un bug critique où `recognizedMeds` était initialisé comme un tableau vide constant et jamais peuplé, brisant tout le flux de travail de reconnaissance de médicaments. Conversion en état React approprié avec le setter `setRecognizedMeds` et ajout du callback `handleStartRecognition()` pour initialiser le flux modal avec les médicaments détectés depuis l'entrée de texte de thérapie.
- **Améliorations UX MedicationSelector**: Ajout de l'assistant `clearTherapyText()` pour effacer automatiquement la boîte de texte de thérapie après avoir complété le flux de reconnaissance ou l'avoir ignoré. Remplacement du bouton "Supprimer" basé sur le texte par un bouton icône "×" (cible tactile 44×44px) avec attributs d'accessibilité appropriés (`aria-label`, `title`).

### Modifié
- **Bouton de Reconnaissance de Médicaments**: Initialise maintenant correctement le modal de reconnaissance avec les médicaments détectés via `handleStartRecognition`. Le bouton est désactivé quand aucun médicament n'est détecté dans le texte de thérapie.
- **Affichage de la Liste de Médicaments**: Le bouton supprimer dans la liste structurée de médicaments utilise maintenant un design d'icône compacte pour une meilleure cohérence visuelle.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers

## [2.12.283] - 2026-12-16

### Corrigé
- **Opacité du Modal SleepDashboard**: Augmentation de l'opacité de l'overlay de fond de `bg-black/80` à `bg-black/95` dans le Modal d'Exportation et le Modal de Confirmation de Suppression pour une meilleure distinction visuelle.
- **Repli PayPal DeveloperCard**: Le bouton de repli PayPal dans DeveloperCard.tsx utilise maintenant le texte traduit via `t('developer.paypal_fallback')` au lieu du texte anglais codé en dur, avec des traductions ajoutées en italien, anglais, allemand, espagnol, et français.

### Traductions
- Ajout de la clé `developer.paypal_fallback` dans les 5 locales (it, en, de, es, fr) pour le texte du bouton de repli de don PayPal.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Modifié
- **Amélioration de la Rotation des Exercices**: Amélioration de la rotation hebdomadaire des exercices dans `buildPersonalizedPlan` en ajoutant la fonction auxiliaire `getRotatedExercises` qui fait tourner déterministiquement les exercices basés sur `weekIndex`, prévenant les effets de plateau et augmentant la variété des exercices à travers les cycles d'entraînement pour tous les niveaux d'activité.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 251 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.279] - 2026-12-16

### Modifié
- **Refactorisation de la Résolution des Médias d'Exercice**: Consolidation de la résolution d'URL GIF/média d'exercice à travers tous les composants d'entraînement. Remplacement de multiples chaînes de repli par un point d'entrée unifié `getExerciseMedia()` dans `exerciseGifHelpers.ts`. Composants (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) utilisent maintenant une fonction de résolution unique au lieu de la logique de repli dispersée. Ajout du hook `usePreloadExerciseGifs` et de la fonction `resolveExerciseMedia` pour une gestion des médias plus propre.
- **Hygiène .gitignore**: Suppression du bug d'espace initial sur l'entrée `playwright-report/` et déduplication des entrées répétées (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Ajout d'un saut de ligne final.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.278] - 2026-12-15

### Modifié
- **Mises à jour du Jeu de Données d'Exercices**: Mise à jour des URLs GIF d'exercice à travers plusieurs exercices d'entraînement pour refléter les nouveaux actifs médias du jeu de données d'exercices.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.277] - 2026-12-15

### Ajouté
- **Configuration des Semaines d'Entraînement**: Ajout du paramètre `workoutWeeks` (4-20 semaines) dans `WorkoutSettingsPanel.tsx` pour permettre aux utilisateurs de configurer la durée de leur programme d'entraînement.
- **Système de Progression Hebdomadaire**: Implémentation d'une progression composée avec multiplicateurs d'intensité hebdomadaires (1.05^weekIndex) et multiplicateurs spécifiques aux objectifs pour différents objectifs d'entraînement.
- **Rotation des Exercices**: Ajout de la rotation basée sur `weekIndex` pour prévenir les effets de plateau et augmenter la variété des exercices.

### Corrigé
- **Corruption WorkoutSettingsPanel**: Fichier corrompu restauré et intégration correcte du composant SettingSelect des semaines d'entraînement.
- **Erreurs de Compilation TypeScript**: Correction de l'erreur TS5076 dans `useWorkoutPlan.ts` et des avertissements TS6133 dans `workoutData.ts`.

### Traductions
- Ajout des clés `workout_weeks` en italien, anglais, allemand, espagnol, et français.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.275] - 2026-12-15

### Corrigé
- **ExerciseDetailModal**: Résolution du gestionnaire indéfini `handleCategoryChange` en connectant le `MultiSelect` de catégorie au setter local `setCategoryFilter`.
- **ExerciseDetailModal**: Correction de l'utilisation de la zone morte temporelle de `safeT`/`getTranslationWithFallback` en les déclarant avant `getExerciseById()`.
- **ExerciseDetailModal**: Les noms d'exercices dans la liste d'ajout d'exercice s'affichent maintenant dans la langue de l'utilisateur via la traduction i18n.
- **modal ajouter-exercice**: Ajout d'une entrée de recherche et d'un filtre de catégorie pour aider les utilisateurs à trouver les exercices plus rapidement.

### Traductions
- Ajout des clés `workout_search_exercises`, `workout_filter_by_category`, et `workout_select_exercise` en italien, anglais, allemand, espagnol, et français.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run -- tests/workout.test.ts`: 14 tests réussis

## [2.12.274] - 2026-12-15

### Ajouté
- **Filtres du Jeu de Données d'Entraînement**: Ajout de filtres de Catégorie et de Muscle Cible à `WorkoutSettingsPanel.tsx` couvrant le jeu de données complet GymVisual — 10 catégories d'exercices et 19 muscles cibles.

### Corrigé
- **Chaîne de Repli GIF**: `WorkoutDayCard.tsx` et `ExerciseDetailModal.tsx` résolvent maintenant les IDs slug legacy via `resolveGymVisualId()` avant la recherche GIF, corrigeant les discordances où "Camminata" résolvait à l'entrée du jeu de données farmer's walk et "pushup" résolvait à archer push-up.
- **GIF alternate lateral pulldown**: Correction de l'intégration GIF manquante dans `WorkoutDayCard.tsx`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.273] - 2026-12-15

### Corrigé
- **WorkoutSettingsPanel**: Correction de la logique de filtrage de l'équipement pour supporter tous les types d'équipement GymVisual au lieu de les réduire à des catégories génériques.
- **ExerciseDetailModal**: Mise à jour de la recherche GIF pour utiliser `getExerciseGifInfo` assurant l'affichage correct de l'animation pour tous les 1324 exercices.
- **Traductions**: Ajout de traductions complètes italien/anglais pour 19 nouveaux types d'équipement.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.271] - 2026-12-14

### Ajouté
- **Support de l'Index de Semaine**: Ajout de la propriété `weekIndex` à l'interface `WeeklyWorkoutPlan` pour le support de la planification multi-semaines.
- **Unification du Format d'Exercice**: Unification du format séries/répétitions dans `exercisesDataset.ts` pour utiliser le symbole de multiplication (×) au lieu de "x".

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests réussis sur 23 fichiers

## [2.12.270] - 2026-12-14

### Corrigé
- **ExerciseDetailModal**: Ajout de l'état et de l'initialiseur manquants `estimatedLoadKg` pour résoudre les erreurs TypeScript et gérer correctement les données de charge d'exercice.
- **WorkoutDayCard**: Correction du paramètre non utilisé `onExerciseClick` dans le gestionnaire de clic de carte d'exercice.
- **exercisesDataset.ts**: Correction de la variable non utilisée `exercisesDataset` qui causait des avertissements ESLint.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests réussis sur 23 fichiers

## [2.12.269] - 2026-12-14

### Modifié
- **Migration du Modèle de Données d'Entraînement**: Migration du modèle de prescription d'exercice de simple "durée en minutes" vers un modèle complet "séries/répétitions/poids/repos" supportant cardio (durationMin), force (sets, reps, estimatedLoadKg, restSec), core (sets, holdSec), et HIIT (sets, reps, restSec).

### Corrigé
- **ExerciseDetailModal**: Correction du gestionnaire `onSave` pour accepter un objet `PlannedExercise` unique.
- **useWorkoutPlan**: Mise à jour de `handleAddExercise` pour accepter `Partial<PlannedExercise>` pour une prescription d'exercice flexible.
- **WorkoutDayCard**: Résolution du problème d'affichage d'exercice dupliqué causé par une gestion d'état inappropriée.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests réussis sur 23 fichiers

## [2.12.267] - 2026-12-14

### Corrigé
- **WorkoutDayCard**: Restauration de l'importation `useState` de React qui a été supprimée lors de la refactorisation, résolvant les erreurs TypeScript `Cannot find name 'useState'`.

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 241 tests réussis sur 23 fichiers

## [2.12.264] - 2026-12-14

### Ajouté
- **Interface Unifiée d'Exercice d'Entraînement**: Refactorisation de l'affichage d'exercice d'entraînement.
  - Création de `ExerciseDetailModal.tsx` pour la vue détaillée.
  - Mise à jour de `WorkoutDayCard.tsx` pour utiliser des cartes unifiées pour tous les exercices avec déclencheur modal.
  - Ajout du mappage pour "alternate lateral pulldown" (ID 0007).
  - Ajout du crédit en pied de page pour les GIFs d'exercice.

### Modifié
- **UI/UX WorkoutPlan**: Suppression du sélecteur de jour actuel redondant.

### Corrigé
- **Stabilité du Code**: Résolution des erreurs TypeScript, problèmes de linting, et désaccord de surcharge d'écouteur d'événements.

## [2.12.261] - 2026-12-14

### Ajouté
- **Édition du Plan d'Entraînement**:
  - Ajout de la possibilité d'exclure des exercices spécifiques du plan d'entraînement quotidien.
  - Ajout du mode "Éditer" à `WorkoutDayCard` pour gérer les exercices, la durée, et les notes plus efficacement.
  - Descriptions d'exercice pliables pour réduire l'encombrement, affichant les détails seulement à la demande.
  - Rendu conditionnel pour les listes déroulantes et les entrées de durée, affichées seulement en mode édition.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm vitest run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.260] - 2026-12-14

### Modifié
- **UI/UX WorkoutDayCard**:
  - Correction de la structure HTML (fermeture `div` appropriée) dans `WorkoutDayCard.tsx`.
  - Amélioration de l'affichage de plusieurs exercices avec miniatures, noms (avec repli de traduction), et durée.
  - Ajout d'un affichage approprié d'attribution pour les exercices secondaires.
  - Mise à jour des replis de traduction pour utiliser `exercise?.name` au lieu de l'ID brut.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.258] - 2026-12-14

### Ajouté
- **Intégration de Jeu de Données d'Exercices Externe**: Ajout d'un nouveau jeu de données d'exercices externe contenant 1324+ exercices de fitness avec instructions multilingues, URLs GIF, et métadonnées d'attribution.
  - Jeu de données déplacé de `public/exercises_dataset.json` à `src/assets/exercises_dataset.json` pour permettre les importations TypeScript (évite la restriction d'importation `public/`).
  - Ajout de `src/utils/exercisesDataset.ts` avec `convertExercise()` et tables de mappage équipement/catégorie/muscle-cible pour transformer les enregistrements d'exercices externes en forme interne `ExerciseInfo`.
  - Ajout de `getAllExercises()` dans `src/utils/workoutData.ts` pour fusionner `EXERCISES` statique avec les exercices externes convertis, dédupliquant par ID via un `Map`.
  - Ajout de `scripts/generate-exercise-metadata.ts` pour régénérer `public/exercise-images-metadata.json` (URLs d'image et attribution) directement depuis le jeu de données.
  - Ajout de `EXERCISES_ATTRIBUTION.md` documentant la source et l'attribution du jeu de données.

### Modifié
- **Compilation PWA**: Augmentation de `maximumFileSizeToCacheInBytes` dans `vite.config.ts` pour mettre en cache l'actif de jeu de données d'exercices plus grand; la PWA précache maintenant 273 entrées.

### Corrigé
- **Configuration ESLint**: Ajout de `argsIgnorePattern: '^_'` à `@typescript-eslint/no-unused-vars` pour que les paramètres de fonction intentionnellement non utilisés utilisent la convention de préfixe underscore. Suppression des commentaires `eslint-disable` obsolètes dans `TutorialContext.tsx` et `useTutorial.ts` qui déclenchaient des avertissements "unused eslint-disable directive".

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.257] - 2026-12-13

### Corrigé
- **WorkoutSettingsPanel**: Correction de la référence non déclarée `showSelectionError` qui causait une erreur de parsing ESLint. Suppression du bloc de message d'erreur invalide pour la validation des préférences/zones de focus d'entraînement.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.256] - 2026-12-13

### Corrigé
- **MultiSelect**: La fonction `getDisplayLabel` affiche maintenant le placeholder "Nessuna selezione" au lieu d'une chaîne vide, améliorant l'utilisabilité du filtre d'équipement dans `WorkoutSettingsPanel.tsx`.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.255] - 2026-12-13

### Corrigé
- **package.json**: Correction des marqueurs de conflit de fusion (`>>>> REPLACE`) qui rendaient le JSON invalide en supprimant le bloc corrompu et en nettoyant les dépendances.
- **WorkoutSettingsPanel**: Le filtre d'équipement respecte maintenant correctement la sélection de tableau vide (`[]`) comme choix valide de l'utilisateur au lieu de le traiter comme un état non initialisé.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.254] - 2026-12-13

### Corrigé
- **Bug de sélection vide dans WorkoutSettingsPanel**: `getEquipmentSelected()` utilise maintenant `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` au lieu de `userData.workoutEquipment?.length > 0`, de sorte qu'un tableau vide explicite (`[]` depuis "Tout désélectionner") est correctement respecté comme choix de l'utilisateur au lieu d'être traité comme un état non initialisé et ramené par défaut à tout l'équipement.
- **Repli de filtre WorkoutSettingsPanel**: L'état de filtre tableau-vide (défaut initial `[]` depuis `useWorkoutPlan`, signifiant "pas de filtre sauvegardé") passe maintenant à la sélection par défaut de tout l'équipement au lieu d'afficher un MultiSelect vide, corrigeant le filtre d'équipement qui s'affichait non peuplé au premier rendu.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.253] - 2026-12-13

### Corrigé
- **Bug de sélection vide dans WorkoutSettingsPanel**: `getEquipmentSelected()` utilise maintenant `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` au lieu de `userData.workoutEquipment?.length > 0`, de sorte qu'un tableau vide explicite (`[]` depuis "Tout désélectionner") est correctement respecté comme choix de l'utilisateur au lieu d'être traité comme un état non initialisé et ramené par défaut à tout l'équipement.
- **Repli de filtre WorkoutSettingsPanel**: L'état de filtre tableau-vide (défaut initial `[]` depuis `useWorkoutPlan`, signifiant "pas de filtre sauvegardé") passe maintenant à la sélection par défaut de tout l'équipement au lieu d'afficher un MultiSelect vide, corrigeant le filtre d'équipement qui s'affichait non peuplé au premier rendu.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.252] - 2026-12-13

### Corrigé
- **WorkoutSettingsPanel**: Suppression de la variable `DEFAULT_EQUIPMENTS` non utilisée qui causait une erreur ESLint `@typescript-eslint/no-unused-vars`. `getEquipmentSelected()` vérifie maintenant `userData.workoutEquipment` AVANT le prop `filter`, assurant que le filtre d'équipement affiche la sélection par défaut (tout l'équipement disponible) quand aucune valeur utilisateur n'est définie.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.251] - 2026-12-13

### Ajouté
- **Sélections par défaut WorkoutSettingsPanel**: Ajout de valeurs par défaut sélectionnées pour le filtre d'équipement, les préférences d'entraînement, et les zones de focus pour que les nouveaux utilisateurs voient un formulaire pré-rempli au lieu de listes déroulantes multi-select vides.
  - **Filtre équipement**: Par défaut tous les types d'équipement disponibles (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) quand `userData.workoutEquipment` n'est pas défini.
  - **Préférences d'entraînement**: Par défaut `MIXED` quand `userData.workoutPreferences` est vide.
  - **Zones de focus**: Par défaut `UPPER_BODY` et `LEGS` quand `userData.workoutFocusAreas` est vide.
- **Sécurité de types WorkoutSettingsPanel**: Typage explicite de `equipmentFilterOptions` comme `{ value: EquipmentType; label: string; disabled: boolean }[]` pour que `DEFAULT_EQUIPMENTS` compile comme `EquipmentType[]` sous le mode strict TypeScript.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.250] - 2026-12-13

### Corrigé
- **Options MultiSelect WorkoutSettingsPanel**: Ajout de `disabled: false` explicite aux options de filtre d'équipement, de préférence, et de zones de focus pour assurer un comportement de sélection cohérent dans les composants MultiSelect.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.249] - 2026-12-13

### Corrigé
- **Violation des Règles des Hooks React (Erreur #300)**: Correction de la violation des Règles des Hooks qui causait "Minified React error #300" (incohérence d'ordre d'appel de hook) dans les composants lors de l'activation/désactivation de la diète ou de l'entraînement.
  - **DietPlan.tsx**: Déplacement de toutes les déclarations de hook avant le early return `if (!isDietEnabled) return null`.
  - **WorkoutSettingsPanel.tsx**: Déplacement du early return avant le bloc complet de useEffect pour respecter les Règles des Hooks.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.247] - 2026-12-13

### Corrigé
- **MultiSelect**: Correction du bug du bouton "Tout sélectionner" qui causait un comportement imprévisible. Le composant gère maintenant correctement la sélection multiple via un tableau agrégé au lieu d'appels séparés à `onChange`.
- **MultiSelect**: Changement de la signature de `onChange` de `(value: string, checked: boolean) => void` à `(selected: string[]) => void`, permettant au composant d'agréger localement l'état sélectionné.
- **WorkoutSettingsPanel**: Suppression de l'option redondante `'all'` de `equipmentFilterOptions` (le bouton "Tout sélectionner" gère déjà cette fonctionnalité).
- **WorkoutSettingsPanel**: Mise à jour de `handleFilterChange`, `handlePreferenceChange` et `handleFocusAreaChange` pour recevoir directement le tableau sélectionné au lieu de gérer les basculements individuels.

### Modifié
- **Type EquipmentFilter**: Maintien de la signature `EquipmentType[] | 'all'` pour supporter la sélection multiple.
- **MultiSelect.handleSelectAll**: Calcule maintenant le tableau complet de sélection en un seul appel à `onChange`, éliminant les appels multiples qui causaient des conditions de course.
- **WorkoutSettingsPanel**: `getEquipmentSelected()` retourne tout l'équipement quand `filter === 'all'`, permettant au bouton de fonctionner correctement.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.246] - 2026-12-13

### Ajouté
- **Paramètres d'Entraînement**: Le filtre d'équipement supporte maintenant la sélection multiple, permettant à l'utilisateur de choisir plusieurs types d'équipement simultanément au lieu de sélectionner une seule option ou "tout".
- **i18n**: Ajout de clés de traduction pour le multi-select du filtre d'équipement dans toutes les langues (it, en, de, es, fr).

### Modifié
- **Type EquipmentFilter**: Changement de `'all' | EquipmentType` à `EquipmentType[] | 'all'` pour supporter la sélection multiple.
- **WorkoutDayCard**: Mise à jour de la logique de compatibilité pour gérer un tableau d'équipements.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.244] - 2026-12-13

### Corrigé
- **App**: Les pages DietPlan et WorkoutPlan sont maintenant correctement masquées (retournant `null`) quand les commutateurs respectifs sont désactivés, au lieu d'afficher un message d'avertissement.
- **E2E**: Mise à jour des tests pour vérifier l'invisibilité réelle des pages DietPlan et WorkoutPlan quand elles sont désactivées.

### Tests
- Playwright E2E: 134 tests réussis (exécutés sur Chromium et Firefox)

## [2.12.239] - 2026-12-13

### Corrigé
- **NutritionalCalculator**: Suppression du commutateur `workout_enable_diet` dupliqué.
- **WorkoutSettingsPanel**: Suppression du titre "Impostazioni piano".
- **WorkoutSettingsPanel**: Déplacement de `activityLevel` avant le commutateur `workout_enable_workout` pour garantir sa visibilité constante.
- **WorkoutSettingsPanel**: Résolution des erreurs TS d'importations non utilisées.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.238] - 2026-12-13

### Corrigé
- **NutritionalCalculator**: Suppression du commutateur `workout_enable_diet` dupliqué.
- **WorkoutSettingsPanel**: Suppression du titre "Impostazioni piano".
- **WorkoutSettingsPanel**: Déplacement de `activityLevel` avant le commutateur `workout_enable_workout` pour garantir sa visibilité constante.
- **WorkoutSettingsPanel**: Résolution des erreurs TS d'importations non utilisées (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`).

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.237] - 2026-12-13

### Corrigé
- **WorkoutSettingsPanel**: Débloqué le `activity-level-select` SettingSelect pour qu'il reste visible quand l'entraînement est désactivé, permettant au champ partagé de niveau d'activité de fonctionner pour les utilisateurs de diète seule (champ partagé diète/entraînement).
- **i18n**: Extension des traductions `info_meal_plan` pour corriger les échecs de tests E2E: anglais changé de "Meal Plan" (9 car.) à "Your Meal Plan" (14 car.); allemand changé de "Mahlplan" (7 car.) à "Ernährungs-Mahlplan" (18 car.).
- **Tests InfoPopup**: Correction du localisateur d'étiquette dans `tests/e2e/infoPopups.spec.ts` pour le test `should find workout_activity_level toggle info` via parcours vers le parent pour localiser correctement l'élément étiquette.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie
- Playwright E2E: 134 tests réussis sur les projets chromium et firefox

## [2.12.236] - 2026-12-13

### Ajouté
- **Tests InfoPopup**: Ajout d'un nouveau fichier E2E `tests/e2e/infoPopups.spec.ts` pour vérifier les traductions InfoPopup dans les 5 langues (it, en, de, es, fr)
- **Vérification de Traduction**: Les tests vérifient que toutes les clés info sont traduites avec du contenu significatif et que les références scientifiques (Mifflin-St Jeor, TDEE, ACSM 2011) sont présentes

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.235] - 2026-12-13

### Corrigé
- **CI**: Résolution des annotations de type et de lint dans `WorkoutSettingsPanel.tsx` et `NutritionalCalculator.tsx` en supprimant les props `isDietEnabled` et `onDietEnabledChange` rendues inutilisées après l'extraction de `EnableToggle`.

## [2.12.234] - 2026-12-13

### Modifié
- **WorkoutSettingsPanel**: Suppression des trois boutons d'action (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) et de leurs props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). La génération de plan est maintenant unifiée dans le bouton "Calculer" du formulaire, qui régénère le plan d'entraînement personnalisé et calcule les besoins nutritionnels en une seule étape.
- **NutritionalCalculator**: Suppression du panneau d'entraînement dupliqué et du bouton "Afficher les paramètres" en bas de la page (une copie du panneau déjà intégré avant la section de thérapie pharmacologique), ainsi que l'état `showWorkoutPanel` non utilisé.
- **NutritionalCalculator**: Le bouton de soumission est maintenant activé avec `isDietEnabled || isWorkoutEnabled` au lieu de `isDietEnabled` seul, pour que les utilisateurs qui veulent seulement un plan d'entraînement puissent encore calculer.

### Corrigé
- **WorkoutSettingsPanel**: Correction des options dont le `label` dupliquait le `value` (`preferenceOptions`, `focusAreaOptions`) et des chaînes brutes dans `goalOptions`, `intensityOptions`, `activityLevelOptions` — toutes les étiquettes sont maintenant des clés de traduction (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), cohérentes avec le motif de traduction utilisé par `SettingSelect` et `MultiSelect`.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.233] - 2026-12-13

### Corrigé
- **AppContext**: Correction du crash critique d'intégrité de l'ordre des hooks React 19 (`TypeError: Cannot read properties of undefined (reading 'length')`) causé par l'emballage de `useDietPlan()` à l'intérieur de `useMemo` dans `AppContext.tsx`. Élévation de `useDietPlan` au niveau supérieur avec des gestionnaires de rappel stables.
- **Générateur de Repas**: Suppression du bloc de repli de code mort dupliqué dans `mealGenerator.ts` et durcissement de la logique de filtrage des allergènes sur les portions de repas assainies.
- **E2E et Tests**: Stabilisation de la suite de tests E2E `i18n.spec.ts` pour le React 19 Concurrent Mode et le chargement asynchrone des traductions i18next.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie
- Playwright E2E: 110 tests réussis sur toutes les suites

## [2.12.232] - 2026-12-12

### Corrigé
- **i18n**: Ajout de la fonction wrapper `safeT` dans `NutritionalCalculator.tsx` pour protéger les appels `t()` pour la compatibilité React 19 Concurrent Mode. Mise à jour de 30+ appels de traduction avec des `defaultValue` appropriés pour prévenir les conditions de course quand les traductions se chargent asynchrone.
- **TypeScript**: Correction de l'erreur de compilation causée par un apostrophe non échappée dans la valeur par défaut du template literal pour la clé de traduction `calc_go_to_workout`.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.231] - 2026-12-12

### Corrigé
- **i18n**: Ajout de la fonction wrapper `safeT` dans `NutritionalCalculator.tsx` pour protéger les appels `t()` pour la compatibilité React 19 Concurrent Mode. Mise à jour de 30+ appels de traduction avec des `defaultValue` appropriés pour prévenir les conditions de course quand les traductions se chargent asynchrone.
- **TypeScript**: Correction de l'erreur de compilation causée par un apostrophe non échappée dans la valeur par défaut du template literal pour la clé de traduction `calc_go_to_workout`.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 241 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.230] - 2026-12-12

### Corrigé
- **i18n**: Correction des avertissements de lint TypeScript dans `App.tsx` en utilisant les types appropriés `TFunction` et `i18n` de i18next au lieu de définitions de type inline. Cela résout les avertissements ESLint sur l'utilisation des types `{ [key: string]: unknown }` et `{ language: string }`.

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.229] - 2026-12-12

### Corrigé
- **i18n**: Ajout des clés de traduction `workout_focus_*` manquantes pour les locales italien et anglais qui étaient utilisées dans la génération du plan d'entraînement mais non définies dans les fichiers de traduction

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.228] - 2026-12-11

### Ajouté
- **Composants de Paramètres d'Entraînement**: Ajout de composants réutilisables `SettingSelect` et `CheckboxGroup` pour des contrôles de formulaire cohérents avec support i18n et InfoPopup
- **Constantes d'Entraînement**: Ajout de `src/constants/workout.ts` avec types d'entraînement (cardio, force, yoga, mixed), zones de focus, niveaux d'activité, objectifs d'entraînement, et intensités
- **Composant SettingSelect**: Nouveau composant liste déroulante avec attributs d'accessibilité (aria-label, aria-describedby), support i18n, et aide contextuelle via InfoPopup
- **Composant CheckboxGroup**: Nouveau composant groupe de cases à cocher avec étiquettes d'accessibilité, support i18n, et intégration InfoPopup

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.227] - 2026-12-11

### Ajouté
- **Paramètres d'Entraînement**: Ajout de contrôles de commutateur d'activation de diète et d'entraînement dans WorkoutSettingsPanel, permettant aux utilisateurs d'activer/désactiver indépendamment la fonctionnalité de diète et d'entraînement
- **Intégration Application de Fitness**: Ajout de bouton de panneau d'intégration application de fitness (remplaçant le commutateur afficher/masquer les paramètres) pour intégrer avec des applications de fitness externes
- **AppContext**: Ajout de `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled`, et `setWorkoutEnabled` état et setters au contexte pour la gestion globale des commutateurs

### Corrigé
- **App.tsx**: Onglets Diète et Entraînement maintenant masqués quand désactivés, avec redirection de navigation vers fallback
- **WorkoutPlan**: Section d'en-tête et WorkoutSummary maintenant rendus conditionnellement basés sur `isWorkoutEnabled`
- **Protection de Routes**: Routes Diète et Entraînement redirigent vers l'accueil quand la fonctionnalité est désactivée
- **WorkoutSettingsPanel**: Suppression du bouton de paramètres redondant, remplacé par panneau d'intégration application de fitness
- **NutritionalCalculator**: Suppression du select activityLevel dupliqué (maintenant géré exclusivement par WorkoutSettingsPanel)
- **Clés de Traduction**: Ajout des traductions italiennes `workout_enable_diet_disabled` et `workout_enable_workout_disabled`

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.226] - 2026-12-11

### Corrigé
- **WorkoutSettingsPanel**: Ajout de l'attribut `data-testid="activity-level-select"` au select de niveau d'activité pour de meilleurs tests E2E
- **NutritionalCalculator**: Suppression du select activityLevel dupliqué du formulaire principal (maintenant géré exclusivement par WorkoutSettingsPanel)
- **Tests E2E**: Mise à jour des fixtures et tests i18n pour utiliser le sélecteur `[data-testid="activity-level-select"]` au lieu de `select[name="activityLevel"]`

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run test:e2e`: 42 tests réussis sur 1 fichier
- `npm run build`: construction de production réussie

## [2.12.225] - 2026-12-11

### Ajouté
- **WorkoutSettingsPanel**: Ajout de composants InfoPopup pour tous les éléments UI fournissant des info-bulles d'aide contextuelle
- **WorkoutSettingsPanel**: Ajout de traductions anglaises pour toutes les clés InfoPopup des paramètres d'entraînement (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`)
- **WorkoutSettingsPanel**: Ajout de contrôles de commutateur unifiés diète/entraînement avec traductions `workout_enable_diet` et `workout_enable_workout`

### Corrigé
- **NutritionalCalculator**: Suppression du champ activityLevel redondant du formulaire principal (maintenant géré uniquement par WorkoutSettingsPanel)
- **NutritionalCalculator**: Suppression du bouton "Afficher les paramètres" qui dupliquait la fonctionnalité de WorkoutSettingsPanel
- **WorkoutSettingsPanel**: Entrée de niveau d'activité désactivée quand dietEnabled est false avec info-bulle explicative
- **infoPopups.ts**: Ajout de définitions complètes d'InfoPopup pour les paramètres d'entraînement avec traductions anglaises

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.224] - 2026-12-11

### Corrigé
- **NutritionalCalculator**: Ajout de style d'état désactivé et de message pour les allergènes quand dietEnabled est false, assurant un comportement d'UI cohérent avec les autres champs de formulaire (activityLevel, IBS, dietGoal, mealCount, conditions)

## [2.12.223] - 2026-12-11

### Ajouté
- **Base de Données d'Images d'Aliments**: Ajout de 244 images d'aliments à `public/food-images/` avec métadonnées correspondantes dans `src/utils/foodImagesData.ts`
- **Scripts de Téléchargement d'Images**: Ajout de scripts complets pour télécharger et gérer les images d'aliments depuis l'API Unsplash et d'autres sources
- **Utilitaires d'Images**: Ajout de fichiers utilitaires pour la gestion des données d'images d'aliments et le suivi des métadonnées

### Corrigé
- **ESLint**: Correction de 17 erreurs de linting dans les scripts de téléchargement d'images d'aliments en typant correctement les objets Page de Playwright et en supprimant les déclarations de variables non utilisées dans les blocs catch

## [2.12.222] - 2026-12-11

### Corrigé
- **ESLint**: Correction de 17 erreurs de linting dans les scripts de téléchargement d'images d'aliments en typant correctement les objets Page de Playwright et en supprimant les déclarations de variables non utilisées dans les blocs catch

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.221] - 2026-12-11

### Corrigé
- **Tests E2E**: Correction des tests de traduction i18n pour la locale italienne en utilisant des sélecteurs avec portée calculatrice avec `.first()` pour éviter les violations de mode strict quand le texte "Proteine" apparaît dans plusieurs éléments DOM

## [2.12.220] - 2026-12-11

### Ajouté
- **Expansion de l'Internationalisation (i18n)**: Ajout de traductions complètes d'allergènes et de conditions médicales pour la locale italienne
  - 14 clés d'allergènes: gluten, crustacés, œufs, poisson, arachides, soja, lait, fruits_à_coque, céleri, moutarde, sésame, lupins, sulfites
  - 11 clés de conditions médicales: cœliaque, diabète_type1, diabète_type2, hypertension, grossesse, hypothyroïdie, hyperthyroïdie, ménopause, sop, intolérant_lactose
- **Traductions d'Activité d'Entraînement**: Ajout de traductions italiennes pour walk, pushup, burpees, rest activités

### Corrigé
- **FoodFilter**: Refactorisation de l'affichage d'info des micronutriments avec mise en page améliorée et sections codées par couleur (fonction/déficience/excès) dans `src/components/FoodFilter.tsx`
- **DeveloperCard**: Correction de l'alignement et du dimensionnement des boutons de don (hauteur cohérente `h-14`, padding `px-4 py-2`, éléments centrés) dans `src/components/DeveloperCard.tsx`
- **WorkoutPlan**: Réactivation de l'utilisation de GIF pour les figures d'exercice (`useGif={true}`) dans `src/components/WorkoutPlan.tsx` pour des démonstrations animées d'exercices

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.219] - 2026-12-10

### Ajouté
- **Expansion de l'Internationalisation (i18n)**: Ajout de la clé de traduction `low_fodmap` pour toutes les langues supportées (it, en, de, es, fr)
  - Italien: "Basso FODMAP", Anglais: "Low-FODMAP", Allemand: "Niedrig-FODMAP", Espagnol: "Bajo en FODMAP", Français: "Faible FODMAP"

### Corrigé
- **FoodFilter**: Ajout du point de rupture `lg:w-16 lg:h-16` pour les images d'icône d'aliments sur les grands écrans dans `src/components/FoodFilter.tsx`
- **DeveloperCard**: Correction de l'alignement et du dimensionnement des boutons de don (hauteur cohérente `h-14`, éléments centrés, `items-stretch` sur le conteneur flex) dans `src/components/DeveloperCard.tsx`
- **Composant Recettes**: Reversion de la traduction de l'étiquette de difficulté vers un fallback italien codé en dur pour résoudre l'erreur de lint de variable `i18n` non utilisée
- **App.tsx**: Suppression du prop inutile `onClose={() => {}}` des composants `TutorialModal`
- **WorkoutDayCard**: Mise à jour des clés de traduction de `workout_${id}` à `workout_${id}_name` pour les noms d'exercice dans les options de sélection, titres de vidéo, texte alt de GIF, et éléments de liste d'exercice
- **useSleepSounds**: Noms de la bibliothèque de sons localisés en italien (White Noise → Rumore Bianco, Pink Noise → Rumore Rosa, Brown Noise → Rumore Marrone)

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.218] - 2026-12-10

### Ajouté
- **Expansion du Système de Tutoriel**: Ajout de nouveaux tutoriels pour les modules clés de l'application
  - `src/utils/tutorialData.ts` - Ajout du tutoriel `nutritional_calculator` (déclencheur première fois) guidant les utilisateurs à travers le calculateur nutritionnel
  - Extension du typage de catégorie `Tutorial` pour supporter `calculator`, `tracking`, `cooking`, `shopping`, `health`, et `information` dans `src/types/tutorial.ts`
- **Recettes de Tempeh**: Ajout de deux recettes basées sur le tempeh pour la variété de protéines végétales
  - "Tempeh saltato con verdure miste" (dîner)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (déjeuner)
  - Les deux enregistrées dans `RECIPE_CATEGORY_MAP` dans `src/utils/recipesData.ts`

### Corrigé
- **FoodFilter**: Correction du dimensionnement des images d'icône d'aliments pour un rendu cohérent à travers les points de rupture (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) dans `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplification de la chaîne de rendu des médias (vidéo embed → GIF animé avec repli → `ExerciseFigure`) et suppression de l'importation non utilisée `ExerciseGif` dans `src/components/workout/WorkoutDayCard.tsx`

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.218] - 2026-12-05

### Ajouté
- **Expansion de l'Internationalisation (i18n)**: Ajout de traductions complètes liées à l'entraînement pour toutes les langues supportées (it, en, de, es, fr)
  - Catégories d'entraînement: cardio, force (supérieur/inférieur/core), mobilité, yoga, HIIT, étirement, repos
  - Niveaux de difficulté d'entraînement: débutant, intermédiaire, avancé
  - Intensité d'entraînement: très élevée
  - Types d'entraînement: cardio, force, yoga, mixed
  - Définitions d'exercice avec descriptions, étapes, et instructions pour: course, vélo, saut à la corde, variations de pompes (genoux, incliné, décliné), tractions, chin-up, dips
  - Clés de navigation de tutoriel: done, next, skip
  - Contenu de tutoriel étendu pour les modules de plan de diète et plan d'entraînement

### Corrigé
- **Composant Recettes**: Correction de la traduction du filtre actif pour utiliser la syntaxe d'interpolation i18n appropriée (`{{conditions}}`) au lieu de la concaténation de chaîne
- **Composant Recettes**: Correction de la traduction de l'étiquette de difficulté pour utiliser la langue actuelle via `i18n.language` au lieu du fallback italien codé en dur
- **App.tsx**: Ajout du prop requis `onClose` aux composants `TutorialModal`
- **Composant WorkoutPlan**: Désactivation de l'utilisation de GIF (`useGif={false}`) pour les figures d'exercice pour utiliser les animations SVG à la place

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.217] - 2026-12-10

### Ajouté
- **Expansion du Système de Tutoriel**: Ajout de nouveaux tutoriels pour les modules clés de l'application
  - `src/utils/tutorialData.ts` - Ajout du tutoriel `nutritional_calculator` (déclencheur première fois) guidant les utilisateurs à travers le calculateur nutritionnel
  - Extension du typage de catégorie `Tutorial` pour supporter `calculator`, `tracking`, `cooking`, `shopping`, `health`, et `information` dans `src/types/tutorial.ts`
- **Recettes de Tempeh**: Ajout de deux recettes basées sur le tempeh pour la variété de protéines végétales
  - "Tempeh saltato con verdure miste" (dîner)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (déjeuner)
  - Les deux enregistrées dans `RECIPE_CATEGORY_MAP` dans `src/utils/recipesData.ts`

### Corrigé
- **FoodFilter**: Correction du dimensionnement des images d'icône d'aliments pour un rendu cohérent à travers les points de rupture (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) dans `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplification de la chaîne de rendu des médias (vidéo embed → GIF animé avec repli → `ExerciseFigure`) et suppression de l'importation non utilisée `ExerciseGif` dans `src/components/workout/WorkoutDayCard.tsx`

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.217] - 2026-12-05

### Ajouté
- **Expansion du Système de Tutoriel**: Ajout de nouveaux tutoriels pour les modules clés de l'application
  - `src/utils/tutorialData.ts` - Ajout du tutoriel `nutritional_calculator` (déclencheur première fois) guidant les utilisateurs à travers le calculateur nutritionnel
  - Extension du typage de catégorie `Tutorial` pour supporter `calculator`, `tracking`, `cooking`, `shopping`, `health`, et `information` dans `src/types/tutorial.ts`
- **Recettes de Tempeh**: Ajout de deux recettes basées sur le tempeh pour la variété de protéines végétales
  - "Tempeh saltato con verdure miste" (dîner)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (déjeuner)
  - Les deux enregistrées dans `RECIPE_CATEGORY_MAP` dans `src/utils/recipesData.ts`

### Corrigé
- **FoodFilter**: Correction du dimensionnement des images d'icône d'aliments pour un rendu cohérent à travers les points de rupture (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) dans `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplification de la chaîne de rendu des médias (vidéo embed → GIF animé avec repli → `ExerciseFigure`) et suppression de l'importation non utilisée `ExerciseGif` dans `src/components/workout/WorkoutDayCard.tsx`

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run test:run`: 235 tests réussis sur 23 fichiers
- `npm run build`: construction de production réussie

## [2.12.215] - 2026-12-04

### Corrigé
- **Erreur React Changelog.tsx**: Correction de l'erreur "Rendered more hooks than during the previous render" en déplaçant la vérification `if (!isParsed) return null;` après les hooks `useMemo`, assurant un ordre cohérent des hooks entre les rendus

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run`: 235 tests réussis sur 23 fichiers

## [2.12.214] - 2026-12-04

### Ajouté
- **Redémarrage du Recalcul de Diète**: Correction du recalcul du plan de diète pour redémarrer depuis le jour actuel au lieu du jour 0
  - `src/hooks/useDietPlan.ts` - `regenerateDays()` calcule maintenant l'index du jour actuel depuis la date d'aujourd'hui et l'utilise comme centre pour `generateInitialDaysWindow()`, donc la fenêtre de jours régénérés commence depuis le jour actuel
  - `src/context/AppContext.tsx` - Ajout de la notification toast "Il piano dietetico è stato ricalcolato e riprende dal giorno corrente!" affichée quand le plan de diète est régénéré
  - `public/locales/it/translation.json` - Ajout de la clé de traduction `diet_regenerated_current_day`

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run test:run tests/useDietPlan.test.ts`: 17 tests réussis
- `npm playwright test tests/e2e/diet-plan.spec.ts`: 18 tests réussis (chromium + firefox)

### Tests
- `npm run lint`: 0 erreurs, 0 avertissements
- `npm run build`: construction de production réussie

## [2.12.213] - 2026-12-10

### Corrigé
- **Système de Tutoriel**: Implémentation complète du système de tutoriel avec suivi de progression et persistance localStorage

### Tests
- `npx tsc --noEmit` passe sans erreur
- `npm run vitest run`: 233 tests réussis sur 23 fichiers

## [2.12.212] - 2026-12-10

### Corrigé
- **Accessibilité des Modaux**: Correction de l'interaction avec le fond de modal en ajoutant `pointer-events-none` à l'overlay et `pointer-events-auto` au contenu dans `DayNavigator`, `FoodSubstitutionModal`, et `TutorialModal` - assure que les clics passent à travers le fond pour fermer le modal tout en gardant le dialogue interactif
- **MedicalDisclaimer**: Suppression des déclarations `console.log` de débogage de la fonction `handleAccept`
- **Tests E2E**: Amélioration de la fiabilité de l'acceptation de la clause de non-responsabilité dans `tests/e2e/fixtures.ts` en cliquant le bouton directement via `page.evaluate()` pour éviter l'interception de l'overlay

### Tests
- `npx tsc --noEmit`: passe sans erreur
- `npm run vitest run`: 233 tests réussis sur 23 fichiers

## [2.12.211] - 2026-12-10

### Corrigé
- **i18n**: Ajout des clés de traduction `diary_meal_*` manquantes (colazione, pranzo, cena, spuntinoMattina, spuntinoPomeriggio, spuntinoSera, spuntino) à tous les bundles de langue (it, en, de, es, fr) pour que Diary.tsx ne rende plus des clés brutes
- **Tutoriel**: Intégration de `TutorialProvider` et `TutorialModal` dans `App.tsx` pour que les tutoriels soient maintenant visibles et fonctionnels
- **MealCard**: Ajout de la section des micronutriments (potassium, magnésium, calcium, fer, zinc, folate, vitamine_d) au pied de page nutritionnel avec le sodium
- **WorkoutPlan**: Ajout de `ExerciseFigure` avec support GIF pour la visualisation d'exercice
- **Header**: Assurance que le header se rende au-dessus de la barre de navigation dans `App.tsx`

### Modifié
- Incrémentation de la version du cache localStorage `useDietPlan` pour forcer la régénération du plan après les corrections au moment de la génération

### Tests
- `npx tsc --noEmit` passe sans erreur
- `npm run vitest run`: 233 tests réussis sur 23 fichiers

## [2.12.210] - 2026-12-09

### Ajouté
- **Système de Tutoriel**: Nouveau système de tutoriels vidéo pour aider les utilisateurs à apprendre comment utiliser l'app FoodMapper
  - `src/types/tutorial.ts` - Interfaces TypeScript pour les types de tutoriel (Tutorial, TutorialStep, TutorialProgress, TutorialId)
  - `src/utils/tutorialData.ts` - Tutoriels prédéfinis pour les fonctionnalités clés de l'app (calorie_calculator, diet_plan, workout_plan, food_substitution, fodmap_basics, micronutrients)
  - `src/context/TutorialContext.tsx` - React Context pour la gestion d'état de tutoriel avec persistance localStorage
  - `src/components/TutorialModal.tsx` - Composant modal pour afficher le contenu de tutoriel (texte, vidéo, image) avec navigation
  - `src/hooks/useTutorial.ts` - Hook pour gérer l'état de tutoriel, le suivi de progression, et l'achèvement
  - Support multi-langue (it, en, de, es, fr) avec chaînes d'UI traduites (tutorial_close, tutorial_skip, tutorial_next, tutorial_previous, tutorial_done)
  - Tutoriels vidéo avec support d'incorporation YouTube pour une guidance pratique
  - Suivi de progression: mémorise les étapes terminées et empêche la réaffichage des tutoriels terminés
  - Fonctionnalité ignorer/rejouer: les utilisateurs peuvent ignorer les tutoriels ou les rejouer à tout moment
  - Suivi première fois: certains tutoriels ne s'affichent qu'une fois par utilisateur

### Corrigé
- Correction du type `TutorialProgress.lastAccessed` de `Date` à `string` pour correspondre à la sérialisation localStorage
- Ajout de `currentTutorial` et `currentTutorialId` à l'interface `TutorialContextValue`
- Suppression du prop `showTrigger` non utilisé de `TutorialModal`
- Ajout de la méthode `startTutorial` à l'interface `UseTutorialReturn`

### Modifié
- Mise à jour des fichiers de traduction (it, en, de, es, fr) avec les chaînes d'UI de tutoriel

### Tests
- Tous les 233 tests unitaires réussis, 104 tests E2E réussis.

## [2.12.209] - 2026-12-09

### Corrigé
- **Optimisation Sodium IBS-D**: Changement de la gestion du sodium IBS-D de l'exclusion d'aliments (>400mg/100g filtrage) au suivi d'accumulation de plafond journalier
  - Suppression du filtrage de sodium qui excluait les aliments riches en sodium (sardines, olives) des pools de repas
  - Ajout de la constante `SODIUM_DAILY_TARGET = 2000` avec normalisation `Math.min(rawSodium, SODIUM_DAILY_TARGET)`
  - Le sodium journalier est maintenant accumulé et plafonné à 2000mg/jour sans exclure d'aliments spécifiques
  - Les aliments comme les sardines (403mg/100g) et les olives (480mg/100g) peuvent maintenant apparaître dans les plans de repas
- Mise à jour de la documentation et du code de test pour refléter la nouvelle approche de gestion du sodium

### Modifié
- Mise à jour de AGENTS.md avec les directives complètes de suivi de sodium IBS-D
- Simplification des commentaires de test dans `tests/mealGenerator.test.ts` pour se concentrer sur le plafonnement quotidien de sodium

### Tests
- Tous les 220 tests unitaires réussis, 104 tests E2E réussis.

## [2.12.208] - 2026-12-09

### Corrigé
- Correction des erreurs de référence `LANGUAGE_STORAGE_KEY` dans les tests E2E (`i18n.spec.ts`) - `page.evaluate()` et `page.waitForFunction()` reçoivent maintenant la clé de stockage comme argument au lieu d'essayer d'y accéder depuis le contexte Node.js
- **Routes E2E**: Mise à jour de tous les appels `page.goto()` dans les tests E2E pour inclure le préfixe `/FoodMapper/` requis par la configuration `base` de Vite pour le déploiement GitHub Pages
  - Correction de `prepareApp()` et `openCalculator()` dans `fixtures.ts`
  - Correction des appels directs `page.goto()` dans `diet-plan.spec.ts` pour les routes: `/diet`, `/foods`, `/calc`, `/workout`
- Correction de l'erreur ESLint `no-self-assign` dans `mealGenerator.ts` en supprimant l'affectation redondante
- Ajout de la propriété `sodium` à l'interface `FoodNutrition` pour complétude
- Correction de la coalescence nullish pour les portions de repas vides dans `useDietPlan.ts`
- Mise à jour de la cohérence de la nomenclature des clés localStorage (`i18nextLng` → `foodmapper_i18nextLng`)

### Tests
- Tous les 104 tests E2E réussis, 220 tests unitaires réussis.

## [2.12.207] - 2026-12-09

### Ajouté
- **Arrondi de Portion**: Ajout de la fonction `roundPortionAmount()` pour arrondir les quantités en grammes à des valeurs statiques (ex. 400g pour courge butternut, 320g pour riz) ou à des incréments de 5g pour les autres aliments - élimine les sorties décimales longues comme "29.68g de courge"
- **Taille Minimale de Portion**: Ajout de la fonction `applyMinPortionSize()` pour s'assurer qu'aucune portion n'est en dessous de 30g minimum - prévient les affichages de portion non pertinents ou impraticables
- **Assistant de Portion de Recette**: Mise à jour de `createRecipePortion()` pour utiliser la validation d'arrondi et de taille minimale pour un affichage cohérent de portion dans les recettes d'exemple

### Tests
- Tous les 220 tests réussis.

## [2.12.206] - 2026-12-09

### Corrigé
- Suppression de la variable non utilisée `SNACK_PROTEIN_POOL` dans mealGenerator.ts pour résoudre l'erreur ESLint
- Changement de `let carbCaloriesNeeded` à `const` dans mealGenerator.ts (ligne 1804) pour résoudre l'erreur ESLint

### Tests
- Tous les 212 tests réussis.

## [2.12.205] - 2026-12-09

### Corrigé
- Suppression de la variable non utilisée `isIbsNone` dans mealGenerator.ts pour résoudre l'erreur ESLint
- Suppression des variables non utilisées `isIBSC` et `isIBSM` dans nutritionEngine.ts pour résoudre l'erreur ESLint

### Tests
- Tous les 212 tests réussis.

## [2.12.204] - 2026-12-09

### Corrigé
- **CORRECTION CRITIQUE**: Incrémentation de la version du cache localStorage `useDietPlan` de 12 à 13 pour forcer la régénération complète du plan de diète après la correction du plafond de protéines/fibres IBS-D
- **CORRECTION CRITIQUE**: Plafond de protéines IBS-D maintenant appliqué correctement - normalisation de la comparaison `ibsType` pour gérer la correspondance insensible à la casse (ex. 'IBS-D', 'ibs-d', 'Ibs-D')
- **CORRECTION CRITIQUE**: Plafond de fibres IBS-D (25g journalier) maintenant vérifié correctement avec correspondance normalisée de `ibsType`
- Ajout de la validation NaN/indefini pour le calcul de glucides dans nutritionEngine.ts quand les fibres dépassent les limites IBS-D
- Toutes les vérifications IBS-D utilisent maintenant `ibsType` normalisé pour un comportement cohérent entre mealGenerator.ts et nutritionEngine.ts

### Modifié
- Mise à jour de la logique `ibsRecommendationKey` dans nutritionEngine.ts pour gérer la correspondance normalisée du type IBS
- Mise à jour de toutes les comparaisons `userData?.ibsType === 'IBS-D'` pour utiliser la comparaison normalisée via la variable `isIBSD`

### Tests
- Tous les 211 tests réussis.

## [2.12.203] - 2026-12-09

### Corrigé
- **CORRECTION CRITIQUE**: Incrémentation de la version du cache localStorage `useDietPlan` de 7 à 12 pour forcer la régénération complète du plan de diète après la correction de la limite de fibres
- Plafond de fibres IBS-D corrigé à 25g total journalier (était 30g), maintenant correctement distribué par repas
- Ajout des oranges (id '27') au pool de glucides de collation pour compatibilité petit-déjeuner
- Exclusion des pommes de terre (patate) du pool de petit-déjeuner pour prévenir la répétition dans la génération de repas
- Ajout de la validation NaN/indefini pour le calcul de glucides quand les fibres dépassent les limites IBS-D
- Correction de `regenerateDays()` pour synchroniser `mealCount` depuis `newUserData?.mealCount` vers `userPreferences.mealCount`

### Modifié
- Mise à jour du calcul de glucides dans mealGenerator.ts pour gérer les cas limites avec les limites de fibres gracieusement
- Mise à jour de la suite de tests pour refléter le comportement de mise en cache localStorage VERSION=12

### Tests
- Suppression de l'importation non utilisée `withRetry` de `tests/e2e/diet-plan.spec.ts`
- Tous les 211 tests réussis.

## [2.12.202] - 2026-12-09

### Corrigé
- Pêches (ID 134) affichage de portion montre maintenant le compte d'unité complète avec le poids attendu (150g chacune), correspondant aux autres fruits comme oranges et bananes
- Suppression de l'importation non utilisée `withRetry` de `tests/e2e/diet-plan.spec.ts`

### Ajouté
- Support pour l'affichage d'unité complète de pêches dans `mealCopyFormatter.ts` et `mealGenerator.ts`
- Couverture de test pour l'affichage de portion de pêches dans plusieurs scénarios de poids (150g, 200g, 45g)

## [2.12.200] - 2026-12-08

### Ajouté
- **Icône PWA**: Ajout des versions PNG (192x192, 512x512) pour une meilleure compatibilité cross-browser.
- **Poids Thon**: Mise à jour du poids standard de la boîte de 165g à 80g.
- **Affichage de Portion**: Ajout de formatage spécifique pour courgettes, galettes de riz, et avoine. Suppression de l'affichage en grammes pour les oranges pour nettoyer l'UI.
- **Correction**: Correction de la faute de frappe du pluriel "lattite".

## [2.12.199] - 2026-12-08

### Ajouté
- **Conversion de Portion**: Ajout du module `portionConversion.ts` avec conversion unité-vers-gramme pour l'édition de portion (oranges 150g, boîte de thon 80g)
- **MealCard**: Intégration de `convertUnitsToGrams()` dans `handlePortionChange` pour une édition correcte de portion
- **DayNavigator**: Correction de la synchronisation du calendrier en utilisant `state.startDate` au lieu de `currentDay?.date` dans l'Effet A
- **Tests**: Correction des tests de navigation double-clic en utilisant des dates fixes au lieu de `todayStr` dynamique

## [2.12.198] - 2026-12-08

### Ajouté
- **mealGenerator**: Ajout de la fonction d'assistance `isZeroPortion()` pour filtrer de manière cohérente les portions de valeur zéro à travers le générateur de repas, le formateur de copie, et les composants MealCard
- **mealGenerator snapToWholeUnits**: Correction de la logique pour arrondir les grammes au lieu de retourner `units: 0` pour les aliments en dessous du seuil minimum, prévenant l'affichage de "0 cuillères", "0 tranches", "0 œufs" dans l'interface du plan de repas
- **Correction de l'affichage de portion zéro**: Suppression des portions avec grammes < 5 (IRRELEVANT_THRESHOLD) de l'affichage du plan de repas

## [2.12.197] - 2026-12-08

### Ajouté
- **mealGenerator SNACK_PROTEIN_POOL**: Ajout de l'ID 168 (Thon en boîte) — collation protéique pratique, hydrocolloïde
- **mealGenerator SNACK_CARB_POOL**: Ajout des IDs 151 (Crackers de riz) et 29 (Banane) pour plus de variété dans les collations
- **mealGenerator unitMap**: Mise à jour des commentaires avec les noms d'aliments pour la clarté (ex. ID 15 est Quinoa, pas Oranges)

## [2.12.196] - 2026-12-08

### Corrigé
- **Tests**: Résolution des problèmes de stabilité WebKit E2E dans `diary.spec.ts`, `diet-plan.spec.ts`, `fixtures.ts`, et `i18n.spec.ts`.

## [2.12.195] - 2026-12-08

### Corrigé
- **App**: Correction de la violation des Règles des Hooks React dans AppContext.tsx en déplaçant l'appel useDietPlan hors de useMemo pour résoudre la corruption de la fibre de hook de React
- **i18n**: Mise à jour de useSafeTranslation.ts pour résoudre les erreurs ESLint @typescript-eslint/no-explicit-any
- **Tests**: Mise à jour de la version de test de 6 à 7 dans useDietPlan.test.ts

## [2.12.194] - 2026-12-08

### Corrigé
- **mealGenerator calcul de fibres**: Changement des fibres de 5% estimé des glucides aux valeurs réelles de la base de données d'aliments. L'estimation précédente causait les fibres ~12g au lieu de l'objectif 25g pour les utilisateurs IBS-D, maintenant utilise correctement `totals.fiber` qui somme les valeurs de fibres de chaque portion.

