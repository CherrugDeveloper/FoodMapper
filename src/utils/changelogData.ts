export type SupportedLang = 'en' | 'it' | 'de' | 'es' | 'fr';

export interface LocalizedChangelogSection {
  en: string[];
  it: string[];
  de: string[];
  es: string[];
  fr: string[];
  [key: string]: string[];
}

export interface ChangelogEntry {
  version: string;
  date: string;
  features: LocalizedChangelogSection;
  fixes: LocalizedChangelogSection;
  improvements: LocalizedChangelogSection;
}

export const changelogEntries: ChangelogEntry[] = [
  {
    version: '2.14.18',
    date: '2026-12-28',
    features: { en: [], it: [], de: [], es: [], fr: [] },
    fixes: {
      en: ['Fixed the update badge logic in `src/context/AppContext.tsx` by reading the latest version from `package.json` instead of the outdated `changelogEntries` data in `src/utils/changelogData.ts`.'],
      it: ['Corretto il logica del badge dell aggiornamento in `src/context/AppContext.tsx` leggendo la versione piu recente da `package.json` invece dei dati obsoleti in `changelogEntries` (`src/utils/changelogData.ts`).'],
      de: ['Die Badge-Logik in `src/context/AppContext.tsx` korrigiert, indem die aktuelle Version aus `package.json` gelesen wird, anstelle der veralteten `changelogEntries`-Daten in `src/utils/changelogData.ts`.'],
      es: ['Corregido el logica del badge de actualización en `src/context/AppContext.tsx` leyendo la versión más reciente de `package.json` en lugar de los datos obsoletos en `changelogEntries` (`src/utils/changelogData.ts`).'],
      fr: ['Correction de la logique du badge de mise à jour dans `src/context/AppContext.tsx` en lisant la version la plus récente depuis `package.json` au lieu des données obsolètes dans `changelogEntries` (`src/utils/changelogData.ts`).'],
    },
    improvements: { en: [], it: [], de: [], es: [], fr: [] },
  },
  {
    version: '2.8.7',
    date: '2026-10-19',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed GitHub Pages CI/CD workflow execution and artifact deployment by stabilizing GitHub Action versions and correcting deployment job conditional in [`.github/workflows/ci.yml`](.github/workflows/ci.yml:210).',
      ],
      it: [
        'Risolta l\'esecuzione del workflow CI/CD di GitHub Pages e il deployment degli artefatti stabilizzando le versioni delle GitHub Action e correggendo il condizionale del job di deploy in [`.github/workflows/ci.yml`](.github/workflows/ci.yml:210).',
      ],
      de: [
        'GitHub Pages CI/CD Workflow-Ausführung und Artefakt-Bereitstellung durch Stabilisierung der GitHub Action-Versionen und Korrektur der Deployment-Job-Bedingung in [`.github/workflows/ci.yml`](.github/workflows/ci.yml:210) behoben.',
      ],
      es: [
        'Se corrigió la ejecución del flujo de trabajo CI/CD de GitHub Pages y el despliegue de artefactos estabilizando las versiones de las GitHub Action y corrigiendo el condicional del trabajo de despliegue en [`.github/workflows/ci.yml`](.github/workflows/ci.yml:210).',
      ],
      fr: [
        'Correction de l\'exécution du workflow CI/CD GitHub Pages et du déploiement des artefacts en stabilisant les versions des GitHub Action et en corrigeant la condition du job de déploiement dans [`.github/workflows/ci.yml`](.github/workflows/ci.yml:210).',
      ],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.12.190',
    date: '2026-11-29',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: ['mealGenerator total protein cap: Applied the IBS-D protein cap (1.4 g/kg, max 133g) to total daily protein, not just per-meal — prevents daily protein overshoot (was 161.5g vs 133g target).'],
      it: ['mealGenerator cap proteine totale: Applicato il cap proteico IBS-D (1.4 g/kg, max 133g) al totale proteico giornaliero, non solo per pasto — previene l\'overshoot proteico giornaliero (era 161.5g vs 133g target).'],
      de: ['mealGenerator Gesamtprotein-Cap: IBS-D Protein-Cap (1,4 g/kg, max 133g) auf die tägliche Gesamtproteinmenge angewendet, nicht nur pro Mahlzeit — verhindert täglichen Protein-Überschuss (war 161,5g vs 133g Ziel).'],
      es: ['mealGenerator límite de proteína total: Se aplicó el límite de proteína IBS-D (1,4 g/kg, máximo 133g) a la proteína diaria total, no solo por comida — evita el exceso de proteína diario (era 161,5g vs 133g objetivo).'],
      fr: ['mealGenerator limite de protéines totale: Le cap protéique IBS-D (1,4 g/kg, max 133g) a été appliqué à la protéine quotidienne totale, pas seulement par repas — empêche le dépassement protéique quotidien (était 161,5g vs 133g cible).'],
    },
    improvements: {
      en: ['Extended ibsType propagation to all getMealPool calls (protein, veg/fruit, fat, carb) so high-sodium foods (>400mg/100g) are excluded from every meal role for IBS-D users.', 'useDietPlan dailyTotals now uses normalized values from generateDayPlan instead of re-summing raw portions, ensuring IBS-D protein/fiber/calorie caps are respected in displayed totals.', 'Bumped localStorage cache VERSION from 4 to 5 to force plan regeneration.'],
      it: ['Estesa la propagazione di ibsType a tutte le chiamate getMealPool (proteine, verdura/frutta, grassi, carboidrati) così gli alimenti ad alto contenuto di sodio (>400mg/100g) sono esclusi da ogni ruolo di pasto per gli utenti IBS-D.', 'useDietPlan dailyTotals ora usa i valori normalizzati da generateDayPlan invece di risommare le porzioni reali, assicurando che i cap proteine/fibre/calorie IBS-D siano rispettati nei totali visualizzati.', 'Bumpato il VERSION della cache localStorage da 4 a 5 per forzare la rigenerazione del piano.'],
      de: ['ibsType-Verbreitung auf alle getMealPool-Aufrufe ausgedehnt (Protein, Gemüse/Obst, Fett, Kohlenhydrate) damit natriumreiche Lebensmittel (>400mg/100g) von jeder Mahlzeitenrolle für IBS-D-Benutzer ausgeschlossen werden.', 'useDietPlan dailyTotals verwendet jetzt normalisierte Werte von generateDayPlan anstatt rohe Portionen neu zu summieren, sodass IBS-D Protein/Ballaststoff/Kalorien-Caps in den angezeigten Totals respektiert werden.', 'localStorage Cache VERSION von 4 auf 5 erhöht, um Plan-Regenerierung zu erzwingen.'],
      es: ['Se extendió la propagación de ibsType a todas las llamadas getMealPool (proteína, verdura/fruta, grasa, carbohidrato) para que los alimentos con alto contenido de sodio (>400mg/100g) se excluyan de cada rol de comida para usuarios IBS-D.', 'useDietPlan dailyTotals ahora usa valores normalizados de generateDayPlan en lugar de re-sumar porciones crudas, asegurando que los límites de proteína/fibra/calorías IBS-D se respeten en los totales mostrados.', 'Se incrementó la versión de caché localStorage de 4 a 5 para forzar la regeneración del plan.'],
      fr: ['Propagation de ibsType étendue à tous les appels getMealPool (protéines, légumes/fruits, graisses, glucides) afin que les aliments riches en sodium (>400mg/100g) soient exclus de chaque rôle de repas pour les utilisateurs IBS-D.', 'useDietPlan dailyTotals utilise maintenant les valeurs normalisées de generateDayPlan au lieu de re-sommer les portions brutes, garantissant que les caps protéines/fibres/calories IBS-D sont respectés dans les totaux affichés.', 'Version du cache localStorage passée de 4 à 5 pour forcer la régénération du plan.'],
    },
  },
  {
    version: '2.12.188',
    date: '2026-11-29',
    features: {
      en: ['IBS "None" Option: Added none as a valid ibsType value allowing users to indicate they do not have IBS. This disables all FODMAP restrictions and applies standard dietary recommendations.'],
      it: ['Opzione "Nessuna IBS": Aggiunto il valore none come ibsType valido per indicare che l\'utente non ha IBS. Disabilita tutte le restrizioni FODMAP e applica raccomandazioni dietetiche standard.'],
      de: ['IBS "Kein IBS" Option: Fügte "none" als gültiges ibsType hinzu, damit Benutzer angeben können, dass sie kein IBS haben. Deaktiviert alle FODMAP-Einschränkungen und wendet Standard-Diät-Empfehlungen an.'],
      es: ['Opción "Ningún IBS": Agregado el valor none como ibsType para indicar que el usuario no tiene IBS. Desactiva todas las restricciones FODMAP y aplica recomendaciones dietéticas estándar.'],
      fr: ['Option "Pas d\'IBS": Ajouté la valeur none comme ibsType pour indiquer que l\'utilisateur n\'a pas de IBS. Désactive toutes les restrictions FODMAP et applique des recommandations diététiques standard.'],
    },
    fixes: {
      en: ['IBS Flow: Users without IBS now get standard diet recommendations without FODMAP filtering or IBS-specific caps.'],
      it: ['Flusso IBS: Gli utenti senza IBS ricevono ora raccomandazioni dietetiche standard senza filtri FODMAP o cap specifici IBS.'],
      de: ['IBS-Fluss: Benutzer senza IBS erhalten jetzt Standard-Diät-Empfehlungen ohne FODMAP-Filter oder IBS-spezifische Caps.'],
      es: ['Flujo IBS: Los usuarios sin IBS ahora obtienen recomendaciones dietéticas estándar sin filtros FODMAP ni caps específicos de IBS.'],
      fr: ['Flux IBS: Les utilisateurs sans IBS obtiennent maintenant des recommandations diététiques standard sans filtre FODMAP ni de caps spécifiques IBS.'],
    },
    improvements: {
      en: ['Added "none" ibsType option across all components (NutritionalCalculator, mealGenerator, nutritionEngine).', 'Added ibs_rec_none and calc_ibs_none translation keys to all 5 locales.', 'Added meal count info to formatAllMealsForCopy output.'],
      it: ['Aggiunto l\'opzione "none" ibsType in tutti i componenti (NutritionalCalculator, mealGenerator, nutritionEngine).', 'Aggiunte le chiavi di traduzione ibs_rec_none e calc_ibs_none a tutte le 5 lingue.', 'Aggiunta l\'informazione sul numero di pasti a formatAllMealsForCopy.'],
      de: ['"none" ibsType-Option in allen Komponenten hinzugefügt (NutritionalCalculator, mealGenerator, nutritionEngine).', 'ibs_rec_none und calc_ibs_none Übersetzungs-Schlüssel zu allen 5 Sprachen hinzugefügt.', 'Mahlzeitenanzahl-Info zu formatAllMealsForCopy hinzugefügt.'],
      es: ['Añadida la opción "none" ibsType en todos los componentes (NutritionalCalculator, mealGenerator, nutritionEngine).', 'Añadidas las claves de traducción ibs_rec_none y calc_ibs_none a todos los 5 idiomas.', 'Añadida la información de conteo de comidas a formatAllMealsForCopy.'],
      fr: ['Option "none" ibsType ajoutée dans tous les composants (NutritionalCalculator, mealGenerator, nutritionEngine).', 'Clés de traduction ibs_rec_none et calc_ibs_none ajoutées dans les 5 locales.', 'Informations sur le nombre de repas ajoutées à formatAllMealsForCopy.'],
    },
  },
  {
    version: '2.8.6',
    date: '2026-10-19',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed 404 translation fetch errors on GitHub Pages subpath by dynamically prepending `getBasePath()` to i18next backend `loadPath` in [`src/i18n.ts`](src/i18n.ts:32).',
      ],
      it: [
        'Risolto l\'errore 404 nel caricamento delle traduzioni su GitHub Pages anteponendo dinamicamente `getBasePath()` al `loadPath` del backend di i18next in [`src/i18n.ts`](src/i18n.ts:32).',
      ],
      de: [
        '404-Übersetzungsabruffehler auf GitHub Pages behoben, indem `getBasePath()` dynamisch zum i18next-Backend `loadPath` in [`src/i18n.ts`](src/i18n.ts:32) vorangestellt wurde.',
      ],
      es: [
        'Se corrigió el error 404 de traducción en GitHub Pages anteponiendo dinámicamente `getBasePath()` al `loadPath` del backend de i18next en [`src/i18n.ts`](src/i18n.ts:32).',
      ],
      fr: [
        'Correction de l\'erreur 404 lors du chargement des traductions sur GitHub Pages en ajoutant dynamiquement `getBasePath()` au `loadPath` du backend i18next dans [`src/i18n.ts`](src/i18n.ts:32).',
      ],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.8.5',
    date: '2026-10-19',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed bug where on startup the site only showed tab buttons and rendered nothing else until page refresh by synchronously initializing `isAppUnlocked` from `disclaimerStorage.get()` in [`src/App.tsx`](src/App.tsx:75).',
      ],
      it: [
        'Risolto il bug per cui all\'avvio il sito mostrava solo i pulsanti delle schede e nient\'altro fino al refresh della pagina inizializzando sincronicamente `isAppUnlocked` da `disclaimerStorage.get()` in [`src/App.tsx`](src/App.tsx:75).',
      ],
      de: [
        'Fehler behoben, bei dem die Website beim Start nur Registerkartenschaltflächen anzeigte und bis zur Seitenaktualisierung nichts anderes renderte, indem `isAppUnlocked` synchron von `disclaimerStorage.get()` in [`src/App.tsx`](src/App.tsx:75) initialisiert wurde.',
      ],
      es: [
        'Se corrigió el error por el cual al inicio el sitio solo mostraba los botones de pestaña y no renderizaba nada más hasta actualizar la página inicializando sincrónicamente `isAppUnlocked` desde `disclaimerStorage.get()` en [`src/App.tsx`](src/App.tsx:75).',
      ],
      fr: [
        'Correction du bug où au démarrage le site ne montrait que les boutons d\'onglet et ne rendait rien d\'autre jusqu\'au rafraîchissement de la page en initialisant de manière synchrone `isAppUnlocked` à partir de `disclaimerStorage.get()` dans [`src/App.tsx`](src/App.tsx:75).',
      ],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.8.4',
    date: '2026-10-19',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed critical startup crash and E2E test failures caused by `AppContent` calling `useAppContext()` outside of `AppProvider` in [`src/App.tsx`](src/App.tsx:67)',
      ],
      it: [
        'Risolto il crash critico all\'avvio e i fallimenti dei test E2E causati da `AppContent` che chiamava `useAppContext()` al di fuori di `AppProvider` in [`src/App.tsx`](src/App.tsx:67)',
      ],
      de: [
        'Kritischen Startabsturz und E2E-Testfehler behoben, die dadurch verursacht wurden, dass `AppContent` `useAppContext()` außerhalb von `AppProvider` in [`src/App.tsx`](src/App.tsx:67) aufrief',
      ],
      es: [
        'Se corrigió el bloqueo crítico de inicio y fallas en las pruebas E2E causadas por `AppContent` llamando a `useAppContext()` fuera de `AppProvider` en [`src/App.tsx`](src/App.tsx:67)',
      ],
      fr: [
        'Correction du crash critique au démarrage et des échecs de tests E2E causés par `AppContent` appelant `useAppContext()` en dehors de `AppProvider` dans [`src/App.tsx`](src/App.tsx:67)',
      ],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.8.3',
    date: '2026-10-19',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed E2E test failures by adding role="dialog" to the loading fallback container in [`src/components/MedicalDisclaimer.tsx`](src/components/MedicalDisclaimer.tsx:30) and clearing DISCLAIMER_SEED_LATCH in [`tests/e2e/auth.spec.ts`](tests/e2e/auth.spec.ts:16) beforeEach hook',
      ],
      it: [
        'Risolti i test E2E aggiungendo role="dialog" al container di caricamento in [`src/components/MedicalDisclaimer.tsx`](src/components/MedicalDisclaimer.tsx:30) e pulendo DISCLAIMER_SEED_LATCH in [`tests/e2e/auth.spec.ts`](tests/e2e/auth.spec.ts:16)',
      ],
      de: [
        'E2E-Testfehler behoben durch Hinzufügen von role="dialog" zum Lade-Container in [`src/components/MedicalDisclaimer.tsx`](src/components/MedicalDisclaimer.tsx:30) und Bereinigen von DISCLAIMER_SEED_LATCH in [`tests/e2e/auth.spec.ts`](tests/e2e/auth.spec.ts:16)',
      ],
      es: [
        'Se corrigieron las pruebas E2E agregando role="dialog" al contenedor de carga en [`src/components/MedicalDisclaimer.tsx`](src/components/MedicalDisclaimer.tsx:30) y limpiando DISCLAIMER_SEED_LATCH en [`tests/e2e/auth.spec.ts`](tests/e2e/auth.spec.ts:16)',
      ],
      fr: [
        'Correction des tests E2E en ajoutant role="dialog" au conteneur de chargement dans [`src/components/MedicalDisclaimer.tsx`](src/components/MedicalDisclaimer.tsx:30) et en nettoyant DISCLAIMER_SEED_LATCH dans [`tests/e2e/auth.spec.ts`](tests/e2e/auth.spec.ts:16)',
      ],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.8.2',
    date: '2026-10-18',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed tab navigation (handleSetActiveTab) in [`src/context/AppContext.tsx`](src/context/AppContext.tsx:58) to use navigateTo() from [`src/utils/navigation.ts`](src/utils/navigation.ts:29), ensuring correct base path support (/FoodMapper) on GitHub Pages',
      ],
      it: [
        'Corretta la navigazione delle schede (handleSetActiveTab) in [`src/context/AppContext.tsx`](src/context/AppContext.tsx:58) per utilizzare navigateTo() da [`src/utils/navigation.ts`](src/utils/navigation.ts:29), garantendo il corretto supporto del percorso base (/FoodMapper) su GitHub Pages',
      ],
      de: [
        'Tab-Navigation (handleSetActiveTab) in [`src/context/AppContext.tsx`](src/context/AppContext.tsx:58) korrigiert, um navigateTo() aus [`src/utils/navigation.ts`](src/utils/navigation.ts:29) zu verwenden, um die korrekte Basispfad-Unterstützung (/FoodMapper) auf GitHub Pages sicherzustellen',
      ],
      es: [
        'Se corrigió la navegación de pestañas (handleSetActiveTab) en [`src/context/AppContext.tsx`](src/context/AppContext.tsx:58) para usar navigateTo() de [`src/utils/navigation.ts`](src/utils/navigation.ts:29), asegurando el soporte correcto de la ruta base (/FoodMapper) en GitHub Pages',
      ],
      fr: [
        'Correction de la navigation par onglets (handleSetActiveTab) dans [`src/context/AppContext.tsx`](src/context/AppContext.tsx:58) pour utiliser navigateTo() de [`src/utils/navigation.ts`](src/utils/navigation.ts:29), garantissant un support correct du chemin de base (/FoodMapper) sur GitHub Pages',
      ],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.8.1',
    date: '2026-10-18',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed 404 Not Found error and routing issues on page reload and direct visits for GitHub Pages SPA sub-routes via query parameter fallback in [`public/404.html`](public/404.html:1), [`public/.nojekyll`](public/.nojekyll:1), and history state restoration in [`src/App.tsx`](src/App.tsx:1)',
      ],
      it: [
        'Risolto l\'errore 404 Not Found e i problemi di routing al ricaricamento della pagina e visite dirette per le sotto-rotta SPA su GitHub Pages tramite fallback dei parametri di query in [`public/404.html`](public/404.html:1), [`public/.nojekyll`](public/.nojekyll:1) e ripristino dello stato history in [`src/App.tsx`](src/App.tsx:1)',
      ],
      de: [
        '404 Not Found-Fehler und Routing-Probleme beim Neuladen der Seite und direkten Besuchen für GitHub Pages SPA-Unterrouten über Query-Parameter-Fallback in [`public/404.html`](public/404.html:1), [`public/.nojekyll`](public/.nojekyll:1) und Verlaufswiederherstellung in [`src/App.tsx`](src/App.tsx:1) behoben',
      ],
      es: [
        'Se corrigió el error 404 Not Found y problemas de ruta al recargar la página y visitas directas para sub-rutas SPA en GitHub Pages mediante respaldo de parámetros de consulta en [`public/404.html`](public/404.html:1), [`public/.nojekyll`](public/.nojekyll:1) y restauración de estado history in [`src/App.tsx`](src/App.tsx:1)',
      ],
      fr: [
        'Correction de l\'erreur 404 Not Found et des problèmes de routage lors du rechargement de la page et des visites directes pour les sous-routes SPA sur GitHub Pages via repli de paramètres dans [`public/404.html`](public/404.html:1), [`public/.nojekyll`](public/.nojekyll:1) et restauration de l\'historique dans [`src/App.tsx`](src/App.tsx:1)',
      ],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.8.0',
    date: '2026-10-18',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed UI freeze and navigation lockup when clicking action buttons (like "vai a dieta") in [`src/components/NutritionalCalculator.tsx`](src/components/NutritionalCalculator.tsx:1) and context',
        'Fixed 404 Not Found error on page reload for GitHub Pages SPA routes via robust query parameter routing fallback in [`public/404.html`](public/404.html:1), [`public/.nojekyll`](public/.nojekyll:1), history state restoration in [`src/App.tsx`](src/App.tsx:1), and `_redirects`/`vercel.json` rewrite configs',
      ],
      it: [
        'Risolto il blocco della UI e il mancato inoltro della navigazione cliccando sui pulsanti di azione (come "vai a dieta") in [`src/components/NutritionalCalculator.tsx`](src/components/NutritionalCalculator.tsx:1) e nel context',
        'Risolto l\'errore 404 Not Found al ricaricamento della pagina per le rotte SPA su GitHub Pages tramite fallback di routing con parametri di query in [`public/404.html`](public/404.html:1), [`public/.nojekyll`](public/.nojekyll:1), ripristino dello stato history in [`src/App.tsx`](src/App.tsx:1) e configurazioni di rewrite `_redirects`/`vercel.json`',
      ],
      de: [
        'UI-Einfrieren und Navigationssperre beim Klicken auf Akitonsschaltflächen (wie "vai a dieta") in [`src/components/NutritionalCalculator.tsx`](src/components/NutritionalCalculator.tsx:1) und Context behoben',
        '404 Not Found-Fehler beim Neuladen der Seite für GitHub Pages SPA-Routen über Query-Parameter-Routing-Fallback in [`public/404.html`](public/404.html:1), [`public/.nojekyll`](public/.nojekyll:1), Verlaufswiederherstellung in [`src/App.tsx`](src/App.tsx:1) und `_redirects`/`vercel.json`-Rewrite-Konfigurationen behoben',
      ],
      es: [
        'Se corrigió el bloqueo de la interfaz de usuario y la falta de navegación al hacer clic en botones de acción (como "vai a dieta") en [`src/components/NutritionalCalculator.tsx`](src/components/NutritionalCalculator.tsx:1) y el contexto',
        'Se corrigió el error 404 Not Found al recargar la página para rutas SPA en GitHub Pages mediante respaldo de parámetros de consulta en [`public/404.html`](public/404.html:1), [`public/.nojekyll`](public/.nojekyll:1), restauración de estado en [`src/App.tsx`](src/App.tsx:1) y configuraciones de reescritura `_redirects`/`vercel.json`',
      ],
      fr: [
        'Correction du gel de l\'interface utilisateur et du blocage de navigation lors du clic sur les boutons d\'action (comme "vai a dieta") dans [`src/components/NutritionalCalculator.tsx`](src/components/NutritionalCalculator.tsx:1) et le contexte',
        'Correction de l\'erreur 404 Not Found lors du rechargement de la page pour les routes SPA sur GitHub Pages via repli de paramètres dans [`public/404.html`](public/404.html:1), [`public/.nojekyll`](public/.nojekyll:1), restauration de l\'historique dans [`src/App.tsx`](src/App.tsx:1) et configurations de réécriture `_redirects`/`vercel.json`',
      ],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.7.9',
    date: '2026-10-16',
    features: {
      en: [
        'Updated GitHub Actions CI workflow to deploy to GitHub Pages on push to `main` branch',
        'Updated `homepage` URL in `package.json` to match the new repository `CherrugDeveloper/FoodMapper`',
      ],
      it: [
        'Aggiornato il workflow CI di GitHub Actions per il deployment su GitHub Pages al push sul branch `main` coretto',
        'Aggiornato l\'URL `homepage` in `package.json` per corrispondere al nuovo repository `CherrugDeveloper/FoodMapper`',
      ],
      de: [
        'GitHub Actions CI-Workflow aktualisiert, um bei Push in den `main`-Branch auf GitHub Pages bereitzustellen',
        'Die `homepage`-URL in `package.json` wurde aktualizzato, um dem neuen Repository `CherrugDeveloper/FoodMapper` zu entsprechen',
      ],
      es: [
        'Se actualizó el flujo de trabajo de CI de GitHub Actions para implementar en GitHub Pages al insertar en la rama `main`',
        'Se actualizó la URL de la `homepage` en `package.json` para que coincida con el nuevo repositorio `CherrugDeveloper/FoodMapper`',
      ],
      fr: [
        'Mise à jour du flux de travail CI GitHub Actions pour déployer sur GitHub Pages lors du push vers la branche `main` branch',
        'Mise à jour de l\'URL `homepage` dans `package.json` pour correspondre au nouveau dépôt `CherrugDeveloper/FoodMapper`',
      ],
    },
    fixes: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    improvements: {
      en: [
        'Renamed `deploy-preview` job to `deploy` in `.github/workflows/ci.yml` for better clarity',
      ],
      it: [
        'Rinominato il job `deploy-preview` in `deploy` in `.github/workflows/ci.yml` per una maggiore chiarezza',
      ],
      de: [
        'Job `deploy-preview` in `.github/workflows/ci.yml` in `deploy` umbenannt, um die Klarheit zu verbessern',
      ],
      es: [
        'Se cambió el nombre del trabajo `deploy-preview` a `deploy` en `.github/workflows/ci.yml` para una mejor claridad',
      ],
      fr: [
        'Renommage du job `deploy-preview` en `deploy` dans `.github/workflows/ci.yml` pour une meilleure clarté',
      ],
    },
  },
  {
    version: '2.7.8',
    date: '2026-10-15',
    features: {
      en: [
        'Restored [`check_keys.cjs`](check_keys.cjs) at the repository root to ensure robust translation key verification across all locales',
      ],
      it: [
        'Ripristinato [`check_keys.cjs`](check_keys.cjs) alla radice del repository per garantire una robusta verifica delle chiavi di traduzione in tutte le localizzazioni',
      ],
      de: [
        '[`check_keys.cjs`](check_keys.cjs) im Repository-Root wiederhergestellt, um eine robuste Überprüfung der Übersetzungsschlüssel über alle Gebietsschemas hinweg sicherzustellen',
      ],
      es: [
        'Restaurado [`check_keys.cjs`](check_keys.cjs) en la raíz del repositorio para garantizar una verificación robusta de las claves de traducción en todas las configuraciones regionales',
      ],
      fr: [
        'Restauration de [`check_keys.cjs`](check_keys.cjs) à la racine du dépôt pour assurer une vérification robuste des clés de traduction dans toutes les locales',
      ],
    },
    fixes: {
      en: [
        'Resolved MODULE_NOT_FOUND error when executing localization checks in CI pipelines',
      ],
      it: [
        'Risolto l\'errore MODULE_NOT_FOUND durante l\'esecuzione dei controlli di localizzazione nelle pipeline CI',
      ],
      de: [
        'MODULE_NOT_FOUND-Fehler beim Ausführen von Lokalisierungsprüfungen in CI-Pipelines behoben',
      ],
      es: [
        'Se resolvió el error MODULE_NOT_FOUND al ejecutar comprobaciones de localización en las canalizaciones de CI',
      ],
      fr: [
        'Résolution de l\'erreur MODULE_NOT_FOUND lors de l\'exécution des vérifications de localisation dans les pipelines CI',
      ],
    },
    improvements: {
      en: [
        'Enhanced translation key validation script to audit missing or extra translation keys automatically',
      ],
      it: [
        'Migliorato lo script di validazione delle chiavi di traduzione per controllare automaticamente chiavi mancanti o in eccesso',
      ],
      de: [
        'Verbessertes Skript zur Validierung von Übersetzungsschlüsseln zur automatischen Prüfung fehlender oder zusätzlicher Übersetzungsschlüssel',
      ],
      es: [
        'Se mejoró el script de validación de claves de traducción para auditar automáticamente las claves faltantes o adicionales',
      ],
      fr: [
        'Amélioration du script de validation des clés de traduction pour auditer automatiquement les clés manquantes ou supplémentaires',
      ],
    },
  },
  {
    version: '2.7.7',
    date: '2026-10-15',
    features: {
      en: [
        'Ensured full compliance with agent rules and gate-first verification with zero warnings/errors',
      ],
      it: [
        'Garantita la piena conformità alle regole degli agenti e alla verifica gate-first con zero avvisi/errori',
      ],
      de: [
        'Vollständige Einhaltung der Agentenregeln und Gate-First-Verifizierung mit Null Warnungen/Fehlern sichergestellt',
      ],
      es: [
        'Garantizada la plena conformidad con las reglas de los agentes y la verificación gate-first sin advertencias ni errores',
      ],
      fr: [
        'Assurance de la conformité complète aux règles des agents et à la vérification gate-first sans avertissements ni erreurs',
      ],
    },
    fixes: {
      en: [
        'Verified codebase and workflow integrity passing all linter and type checks',
      ],
      it: [
        'Verificata l\'integrità della codebase e del workflow superando tutti i controlli di linter e tipi',
      ],
      de: [
        'Codebase- und Workflow-Integrität durch Bestehen aller Linter- und Typüberprüfungen verifiziert',
      ],
      es: [
        'Se verificó la integridad de la base de código y del flujo de trabajo superando todas las comprobaciones de linter y tipos',
      ],
      fr: [
        'Vérification de l\'intégrité de la base de code et du flux de travail en réussissant toutes les vérifications de linter et de types',
      ],
    },
    improvements: {
      en: [
        'Cleaned up redundant deployment workflows and optimized CI workflow concurrency, caching, and artifact uploads in [`ci.yml`](.github/workflows/ci.yml)',
      ],
      it: [
        'Rimossi workflow di deployment ridondati e ottimizzati concorrenza, caching e upload degli artifact in [`ci.yml`](.github/workflows/ci.yml)',
      ],
      de: [
        'Entfernte redundante Bereitstellungs-Workflows und optimierte CI-Workflows in [`ci.yml`](.github/workflows/ci.yml)',
      ],
      es: [
        'Eliminados flujos de despliegue redundantes y optimizados en [`ci.yml`](.github/workflows/ci.yml)',
      ],
      fr: [
        'Supprimé les flux de déploiement redondants et optimisé [`ci.yml`](.github/workflows/ci.yml)',
      ],
    },
  },
  {
    version: '2.7.3',
    date: '2026-10-15',
    features: {
      en: [
        'Added runtime schema validation for localStorage storage utilities in [`src/utils/storage.ts`](src/utils/storage.ts)',
      ],
      it: [
        'Aggiunta validazione dello schema a runtime per le utility di storage in localStorage in [`src/utils/storage.ts`](src/utils/storage.ts)',
      ],
      de: [
        'Laufzeit-Schema-Validierung für localStorage-Storage-Dienstprogramme in [`src/utils/storage.ts`](src/utils/storage.ts) hinzugefügt',
      ],
      es: [
        'Se añadió validación de esquema en tiempo de ejecución para las utilidades de almacenamiento en [`src/utils/storage.ts`](src/utils/storage.ts)',
      ],
      fr: [
        'Ajout d\'une validation de schéma à l\'exécution pour les utilitaires de stockage dans [`src/utils/storage.ts`](src/utils/storage.ts)',
      ],
    },
    fixes: {
      en: [
        'Verified zero ESLint warnings and TypeScript compilation success',
      ],
      it: [
        'Verificata l\'assenza di warning ESLint e il successo della compilazione TypeScript',
      ],
      de: [
        'Keine ESLint-Warnungen und erfolgreiche TypeScript-Kompilierung verifiziert',
      ],
      es: [
        'Se verificó la ausencia de advertencias de ESLint y el éxito en la compilación de TypeScript',
      ],
      fr: [
        'Vérification de l\'absence d\'avertissements ESLint et du succès de la compilation TypeScript',
      ],
    },
    improvements: {
      en: [
        'Enhanced storage robustness with strict runtime validation schemas',
      ],
      it: [
        'Migliorata la robustezza dello storage con rigorosi schemi di validazione a runtime',
      ],
      de: [
        'Speicherrobustheit mit strengen Laufzeit-Validierungsschemas verbessert',
      ],
      es: [
        'Se mejoró la robustez del almacenamiento con esquemas estrictos de validación en tiempo de ejecución',
      ],
      fr: [
        'Amélioration de la robustesse du stockage avec des schémas stricts de validation à l\'exécution',
      ],
    },
  },
  {
    version: '2.7.0',
    date: '2026-10-14',
    features: {
      en: [
        'Integrated comprehensive changelog update and version tracking system according to project rules',
      ],
      it: [
        'Integrato il sistema completo di aggiornamento del changelog e tracciamento della versione secondo le regole del progetto',
      ],
      de: [
        'Integriertes umfassendes Changelog-Update- und Versionsnachverfolgungssystem gemäß den Projektregeln',
      ],
      es: [
        'Integrado el sistema completo de actualización del changelog y seguimiento de versiones según las reglas del proyecto',
      ],
      fr: [
        'Intégration du système complet de mise à jour du journal des modifications et de suivi des versions conformément aux règles du projet',
      ],
    },
    fixes: {
      en: [
        'Resolved all pending issues and verified full build/test/lint compliance',
      ],
      it: [
        'Risolti tutti i problemi pendenti e verificata la conformità completa di build/test/lint',
      ],
      de: [
        'Alle ausstehenden Probleme behoben und die vollständige Build-/Test-/Lint-Konformität verifiziert',
      ],
      es: [
        'Resueltos todos los problemas pendientes y verificada la conformidad total de compilación/pruebas/lint',
      ],
      fr: [
        'Résolution de tous les problèmes en suspens et vérification de la conformité complète de la compilation, des tests et du linter',
      ],
    },
    improvements: {
      en: [
        'Updated version to 2.7.0 with changelog notifications and localized entries',
      ],
      it: [
        'Aggiornata la versione alla 2.7.0 con notifiche del changelog e voci localizzate',
      ],
      de: [
        'Version auf 2.7.0 aktualisiert mit Changelog-Benachrichtigungen und lokalisierten Einträgen',
      ],
      es: [
        'Actualizada la versión a 2.7.0 con notificaciones de changelog y entradas localizadas',
      ],
      fr: [
        'Mise à jour de la version 2.7.0 avec notifications du journal des modifications et entrées localisées',
      ],
    },
  },
  {
    version: '2.6.9',
    date: '2026-10-14',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed Playwright E2E mobile viewport selector failure for the Diary button in tests/e2e/diary.spec.ts by robustly checking element visibility and falling back to the mobile icon selector',
      ],
      it: [
        'Corretto il fallimento del selettore mobile Playwright E2E per il pulsante del Diario in tests/e2e/diary.spec.ts controllando la visibilità dell\'elemento e gestendo il fallback al selettore con icona mobile',
      ],
      de: [
        'Playwright-E2E-Mobile-Viewport-Selektorfehler für den Tagebuch-Button in tests/e2e/diary.spec.ts behoben, indem die Elementvisibilität robust geprüft und auf den Mobile-Icon-Selektoren zurückgegriffen wird',
      ],
      es: [
        'Corregido el fallo del selector móvil Playwright E2E para el botón del Diario en tests/e2e/diary.spec.ts comprobando la visibilidad del elemento y aplicando un selector alternativo para iconos móviles',
      ],
      fr: [
        'Correction de l\'échec du sélecteur mobile Playwright E2E pour le bouton du Journal dans tests/e2e/diary.spec.ts en vérifiant la visibilité de l\'élément et en basculant sur le sélecteur d\'icône mobile',
      ],
    },
    improvements: {
      en: [
        'Enhanced resilience of E2E navigation specs across both desktop and mobile viewports',
      ],
      it: [
        'Migliorata la resilienza delle specifiche di navigazione E2E sia su viewport desktop che mobile',
      ],
      de: [
        'Verbesserte Robustheit der E2E-Navigationsspezifikationen über Desktop- und Mobile-Viewports hinweg',
      ],
      es: [
        'Mejorada la robustez de las especificaciones de navegación E2E en viewports de escritorio y móviles',
      ],
      fr: [
        'Amélioration de la robustesse des spécifications de navigation E2E sur les viewports de bureau et mobiles',
      ],
    },
  },
  {
    version: '2.6.8',
    date: '2026-10-06',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed Playwright E2E timeouts in the disclaimer, authentication and language specs: the disclaimer seed init script is now latched to fire once per browser context instead of on every navigation, so acceptance is no longer erased on reload',
        'Fixed mismatched localized disclaimer, accept-button and calculator labels in the E2E fixtures, which never matched the rendered heading or button text',
        'Fixed a dead language-selector locator in auth.spec.ts by seeding the language through an init script before the first document script runs',
      ],
      it: [
        'Corretti i timeout Playwright E2E negli spec del disclaimer, autenticazione e lingua: lo script di inizializzazione del seed del disclaimer è ora latchato per eseguire una sola volta per contesto del browser invece che a ogni navigazione, così l\'accettazione non viene più cancellata al reload',
        'Corrette le etichette localizzate di disclaimer, pulsante di accettazione e calcolatore nei fixture E2E, che non corrispondevano mai al titolo o al testo del pulsante renderizzato',
        'Corretto un locator del selettore lingua morto in auth.spec.ts seminando la lingua tramite uno script di inizializzazione prima del primo script del documento',
      ],
      de: [
        'Playwright-E2E-Timeouts in Disclaimer-, Authentifizierungs- und Sprach-Specs behoben: Das Init-Script des Disclaimer-Seeds ist jetzt pro Browser-Kontext gelatcht und läuft nur noch einmal statt bei jeder Navigation, sodass die Zustimmung beim Reload nicht mehr gelöscht wird',
        'Falsche lokalisierte Disclaimer-, Zustimmungs- und Rechner-Beschriftungen in den E2E-Fixtures korrigiert, die nie mit dem gerenderten Titel oder Button-Text übereinstimmten',
        'Toten Locator des Sprachselektors in auth.spec.ts behoben, indem die Sprache per Init-Script vor dem ersten Dokument-Skript gesetzt wird',
      ],
      es: [
        'Corregidos los timeouts E2E de Playwright en las specs de aviso, autenticación e idioma: el script de inicialización del seed del aviso ahora está bloqueado para ejecutarse una sola vez por contexto del navegador en lugar de en cada navegación, de modo que la aceptación ya no se borra al recargar',
        'Corregidas las etiquetas localizadas de aviso, botón de aceptación y calculadora en los fixtures E2E, que nunca coincidían con el título o el texto del botón renderizado',
        'Corregido un locator del selector de idioma inexistente en auth.spec.ts sembrando el idioma mediante un script de inicialización antes del primer script del documento',
      ],
      fr: [
        'Délais d\'expiration E2E Playwright corrigés dans les specs disclaimer, authentification et langue : le script d\'initialisation du seed du disclaimer est désormais verrouillé pour ne s\'exécuter qu\'une fois par contexte de navigateur au lieu de chaque navigation, l\'acceptation n\'est donc plus effacée au rechargement',
        'Étiquettes localisées de disclaimer, de bouton d\'acceptation et de calculateur corrigées dans les fixtures E2E, qui ne correspondaient jamais au titre ou au texte du bouton rendu',
        'Locator de sélecteur de langue mort corrigé dans auth.spec.ts en injectant la langue via un script d\'initialisation avant le premier script du document',
      ],
    },
    improvements: {
      en: [
        'Added explicit waits, storage polling and retry helpers to the Playwright fixtures so E2E tests no longer depend on fixed sleeps or ambiguous global selectors',
        'Added a dedicated Playwright CI workflow with build-once/serve-once separation, browser caching, artifact upload for reports and traces, and job-level timeouts',
      ],
      it: [
        'Aggiunte attese esplicite, polling dello storage e helper di retry ai fixture Playwright, così i test E2E non dipendono più da sleep fissi o selettori globali ambigui',
        'Aggiunto un workflow CI Playwright dedicato con separazione build/servizio, cache dei browser, upload degli artefatti di report e tracce e timeout a livello di job',
      ],
      de: [
        'Explizite Wartezeiten, Storage-Polling und Retry-Helfer zu den Playwright-Fixtures ergänzt, damit E2E-Tests nicht mehr von festen Sleeps oder mehrdeutigen globalen Selektoren abhängen',
        'Dedizierten Playwright-CI-Workflow mit Build-und-Serve-Trennung, Browser-Caching, Artefakt-Upload für Reports und Traces sowie Job-Timeouts ergänzt',
      ],
      es: [
        'Añadidas esperas explícitas, sondeo de almacenamiento y helpers de reintento a los fixtures de Playwright para que las pruebas E2E ya no dependan de esperas fijas ni selectores globales ambiguos',
        'Añadido un flujo de CI de Playwright dedicado con separación de compilación y servido, caché de navegadores, subida de artefactos de informes y trazas y tiempos de espera a nivel de job',
      ],
      fr: [
        'Ajout d\'attentes explicites, de sondage du stockage et d\'helpers de réessai aux fixtures Playwright, afin que les tests E2E ne dépendent plus d\'attentes fixes ni de sélecteurs globaux ambigus',
        'Ajout d\'un workflow CI Playwright dédié avec séparation build/serve, cache des navigateurs, téléversement des artefacts de rapports et de traces, et timeouts au niveau du job',
      ],
    },
  },
  {
    version: '2.6.7',
    date: '2026-10-04',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed Playwright E2E readiness with a typed app-ready signal, accessible disclaimer dialog, deterministic storage setup, and fresh preview builds',
        'Fixed Playwright startup reliability by exposing typed window.i18n and consistently bypassing the disclaimer in app-ready E2E flows',
      ],
      it: [
        'Corretta la readiness E2E Playwright con segnale app-ready tipizzato, dialogo disclaimer accessibile, storage deterministico e build preview fresche',
        'Corretta l\'affidabilità dell\'avvio Playwright esponendo window.i18n tipizzato e bypassando coerentemente il disclaimer nei flussi E2E pronti per l\'app',
      ],
      de: [
        'Playwright-E2E-Bereitschaft verbessert: typisiertes App-Ready-Signal, zugänglicher Disclaimer-Dialog, deterministischer Storage und frische Preview-Builds',
        'Playwright-Startzuverlässigkeit verbessert: typisiertes window.i18n bereitgestellt und der Disclaimer in bereiten E2E-App-Flows konsistent übersprungen',
      ],
      es: [
        'Mejorada la preparación E2E de Playwright con señal app-ready tipada, diálogo de aviso accesible, almacenamiento determinista y builds preview frescas',
        'Mejorada la fiabilidad de inicio de Playwright: window.i18n tipado expuesto y el aviso omitido de forma coherente en los flujos E2E de aplicación lista',
      ],
      fr: [
        'Fiabilité E2E Playwright améliorée avec signal app-ready typé, dialogue de disclaimer accessible, stockage déterministe et builds preview fraîches',
        'Fiabilité du démarrage Playwright améliorée : window.i18n typé exposé et disclaimer ignoré de façon cohérente dans les flux E2E prêts pour l\'application',
      ],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.6.4',
    date: '2026-10-03',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Removed explicit `any` types in i18n initialization to resolve ESLint errors'
      ],
      it: [
        'Rimossi i tipi `any` espliciti nell\'inizializzazione di i18n per risolvere gli errori ESLint'
      ],
      de: [
        'Explizite `any`-Typen bei der i18n-Initialisierung entfernt, um ESLint-Fehler zu beheben'
      ],
      es: [
        'Eliminados los tipos explícitos `any` en la inicialización de i18n para resolver errores de ESLint'
      ],
      fr: [
        'Suppression des types `any` explicites dans l\'initialisation de i18n pour résoudre les erreurs ESLint'
      ],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.6.3',
    date: '2026-10-03',
    features: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      en: [
        'Fixed compilation issue in tests (double variable declaration in useSleepTracking)'
      ],
      it: [
        'Risolto problema di compilazione nei test (doppia dichiarazione nel tracciamento sonno)'
      ],
      de: [
        'Kompilierungsproblem in Tests behoben (doppelte Variablendeklaration im Schlaftracking)'
      ],
      es: [
        'Resuelto problema de compilación en pruebas (doble declaración en el seguimiento del sueño)'
      ],
      fr: [
        'Problème de compilation résolu dans les tests (double déclaration dans le suivi du sommeil)'
      ],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.6.2',
    date: '2026-10-01',
    features: {
      en: [
        'DeveloperCard redesign: new community engagement buttons (GitHub Discussions, Star, Share)',
        'Share modal with WhatsApp, Telegram, X, and direct link copy options',
        'PayPal donate section with fallback link for SDK load failures',
        'Removed redundant GitHub button from social links',
      ],
      it: [
        'Riprogettazione DeveloperCard: nuovi pulsanti di engagement comunitario (GitHub Discussions, Star, Condividi)',
        'Modale di condivisione con opzioni WhatsApp, Telegram, X e copia link diretto',
        'Sezione donazioni PayPal con link di fallback per errori di caricamento SDK',
        'Rimosso pulsante GitHub ridondante dai link sociali',
      ],
      de: [
        'DeveloperCard-Redesign: neue Community-Engagement-Buttons (GitHub Discussions, Star, Teilen)',
        'Teilen-Modal mit WhatsApp, Telegram, X und direktem Link-Kopieren',
        'PayPal-Spendenbereich mit Fallback-Link für SDK-Ladefehler',
        'Redundanten GitHub-Button aus Social Links entfernt',
      ],
      es: [
        'Rediseño de DeveloperCard: nuevos botones de engagement comunitario (GitHub Discussions, Star, Compartir)',
        'Modal de compartir con opciones de WhatsApp, Telegram, X y copia de enlace directo',
        'Sección de donaciones PayPal con enlace de respaldo para fallos de carga del SDK',
        'Eliminado botón de GitHub redundante de los enlaces sociales',
      ],
      fr: [
        'Refonte de DeveloperCard : nouveaux boutons d\'engagement communautaire (GitHub Discussions, Star, Partager)',
        'Modale de partage avec options WhatsApp, Telegram, X et copie de lien direct',
        'Section de dons PayPal avec lien de secours pour les échecs de chargement du SDK',
        'Suppression du bouton GitHub redondant des liens sociaux',
      ],
    },
    fixes: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    improvements: {
      en: [
        'PayPal SDK now includes onerror fallback for ad-blocker or network failures',
      ],
      it: [
        'PayPal SDK ora include fallback onerror per blocchi ad-blocker o errori di rete',
      ],
      de: [
        'PayPal-SDK enthält jetzt onerror-Fallback für Ad-Blocker- oder Netzwerkfehler',
      ],
      es: [
        'PayPal SDK ahora incluye fallback onerror para bloqueadores de anuncios o fallos de red',
      ],
      fr: [
        'PayPal SDK inclut maintenant un fallback onerror pour les bloqueurs de publicités ou les échecs réseau',
      ],
    },
  },
  {
    version: '2.6.1',
    date: '2026-09-29',
    features: {
      it: [],
      en: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      it: [
        'Added Performance Modal for system stats display',
        'Risolta pagina bianca PWA desktop con fallback navigazione SPA Workbox',
        'Corretti test E2E falliti (localStorage Firefox/timeout i18n, configurazione trace, deprecazione Node.js)',
        'Creata skill Zoo per aggiornamenti automatici del changelog',
        'Aggiunto error boundary per errori di caricamento chunk lazy route',
        '185 test Playwright superati su tutti i 5 browser, 7 problemi risolti: traduzione disclaimer italiano, re-render React pushState, localStorage/i18nextLng, test i18n per browser non Chromium, race condition Firefox selectOption, prevenzione crash WebKit, workers/retry caricamento parallelo WebKit',
      ],
      en: [
        'Added Performance Modal for system stats display',
        'Fixed PWA desktop blank page by adding Workbox SPA navigation fallback',
        'Fixed E2E test failures (Firefox localStorage/i18n timeout, trace config, Node.js deprecation)',
        'Created Zoo skill for automated changelog updates',
        'Added error boundary for lazy-route chunk loading failures',
        '185 Playwright tests passing across all 5 browsers, 7 issues fixed: Italian disclaimer translation, React pushState re-render, localStorage/i18nextLng, i18n test for non-Chromium browsers, Firefox selectOption race, WebKit crash prevention, WebKit parallel load workers/retries',
      ],
      de: [
        'Added Performance Modal for system stats display',
        'Behoben: Leere PWA-Desktop-Seite durch Workbox SPA-Navigations-Fallback',
        'Behoben: Fehlgeschlagene E2E-Tests (Firefox localStorage/i18n-Timeout, Trace-Konfiguration, Node.js-Deprecation)',
        'Zoo-Skill für automatisierte Changelog-Updates erstellt',
        'Error Boundary für fehlgeschlagene Lazy-Route-Chunk-Ladevorgänge hinzugefügt',
        '185 Playwright-Tests bestehen in allen 5 Browsern, 7 Probleme behoben: italienische Disclaimer-Übersetzung, React pushState Re-Render, localStorage/i18nextLng, i18n-Test für Nicht-Chromium-Browser, Firefox selectOption-Race-Condition, WebKit-Absturzprävention, WebKit-Parallel-Load-Workers/Retries',
      ],
      es: [
        'Added Performance Modal for system stats display',
        'Corregida página blanca PWA de escritorio con fallback de navegación SPA de Workbox',
        'Corregidas fallas en pruebas E2E (localStorage Firefox/tiempo de espera i18n, configuración de trace, deprecación de Node.js)',
        'Creada skill Zoo para actualizaciones automáticas del changelog',
        'Añadido error boundary para fallos de carga de chunks de lazy route',
        '185 pruebas Playwright superadas en los 5 navegadores, 7 problemas corregidos: traducción del disclaimer en italiano, re-renderizado React pushState, localStorage/i18nextLng, prueba i18n para navegadores no Chromium, condición de carrera Firefox selectOption, prevención de fallos WebKit, workers/reintentos de carga paralela WebKit',
      ],
      fr: [
        'Added Performance Modal for system stats display',
        'Corrigé page blanche PWA desktop avec fallback navigation SPA Workbox',
        'Corrigé échecs tests E2E (localStorage Firefox/délai d\'attente i18n, configuration trace, dépréciation Node.js)',
        'Skill Zoo créée pour mises à jour automatiques du changelog',
        'Ajouté error boundary pour les échecs de chargement de chunks lazy route',
        '185 tests Playwright réussis sur les 5 navigateurs, 7 problèmes corrigés : traduction du disclaimer en italien, re-rendu React pushState, localStorage/i18nextLng, test i18n pour navigateurs non Chromium, condition de course Firefox selectOption, prévention des crashs WebKit, workers/nouvelles tentatives de chargement parallèle WebKit',
      ],
    },
    improvements: {
      it: [],
      en: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '2.5.0',
    date: '2026-09-28',
    features: {
      it: [
        'Sistema completo di tracciamento del sonno con SleepTracker, SleepDashboard, suoni rilassanti e consigli personalizzati',
        'Database alimentare ampliato a 90 elementi (22 nuovi alimenti low-FODMAP: avocado, funghi porcini, limone, olive, pinoli, farina di riso, cannella, prezzemolo, basilico, menta, salvia, pepe nero, paprika, cumino, olio di sesamo/tahini, salsa di soia tamari, latte di cocco, sedano, anacardi, feta, lenticchie rosse, saccarosio)',
        'Protocollo dietetico FODMAP migliorato con filtraggio stagionale degli alimenti e livelli FODMAP dettagliati',
        'Enciclopedia espansa con nuovi articoli educativi su nutrizione e IBS',
      ],
      en: [
        'Complete sleep tracking system with SleepTracker, SleepDashboard, relaxing sounds, and personalized advice',
        'Food database expanded to 90 items (22 new low-FODMAP foods: avocado, porcini mushrooms, lemon, olives, pine nuts, rice flour, cinnamon, parsley, basil, mint, sage, black pepper, paprika, cumin, sesame oil/tahini, soy sauce tamari, coconut milk, celery, cashews, feta cheese, red lentils, sucrose)',
        'Enhanced FODMAP diet protocol with seasonal food filtering and detailed FODMAP levels',
        'Encyclopedia expanded with new educational articles on nutrition and IBS',
      ],
      de: [
        'Vollständiges Schlaftracking-System mit SleepTracker, SleepDashboard, entspannenden Klängen und personalisierten Ratschlägen',
        'Lebensmitteldatenbank auf 90 Einträge erweitert (22 neue FODMAP-arme Lebensmittel: Avocado, Pfifferlinge, Zitrone, Oliven, Pinienkerne, Reismehl, Zimt, Petersilie, Basilikum, Minze, Salbei, schwarzer Pfeffer, Paprika, Kreuzkümmel, Sesamöl/Tahini, Sojasauce Tamari, Kokosmilch, Sellerie, Cashewnüsse, Feta, rote Linsen, Saccharose)',
        'Verbessertes FODMAP-Diätprotokoll mit saisonaler Lebensmittelfilterung und detaillierten FODMAP-Stufen',
        'Erweiterte Enzyklopädie mit neuen Bildungsartikeln über Ernährung und IBS',
      ],
      es: [
        'Sistema completo de seguimiento del sueño con SleepTracker, SleepDashboard, sonidos relajantes y consejos personalizados',
        'Base de datos de alimentos ampliada a 90 elementos (22 nuevos alimentos bajos en FODMAP: aguacate, champiñones porcini, limón, aceitunas, piñones, harina de arroz, canela, perejil, albahaca, menta, salvia, pimienta negra, pimentón, comino, aceite de sésamo/tahini, salsa de soja tamari, leche de coco, apio, anacardos, queso feta, lentejas rojas, sacarosa)',
        'Protocolo de dieta FODMAP mejorado con filtrado estacional de alimentos y niveles FODMAP detallados',
        'Enciclopedia expandida con nuevos artículos educativos sobre nutrición y SII',
      ],
      fr: [
        'Système complet de suivi du sommeil avec SleepTracker, SleepDashboard, sons relaxants et conseils personnalisés',
        'Base de données alimentaire étendue à 90 éléments (22 nouveaux aliments pauvres en FODMAP : avocat, champignons porcini, citron, olives, pignons, farine de riz, cannelle, persil, basilic, menthe, sauge, poivre noir, paprika, cumin, huile de sésame/tahini, sauce soja tamari, lait de coco, céleri, noix de cajou, feta, lentilles rouges, saccharose)',
        'Protocole diététique FODMAP amélioré avec filtrage saisonnier des aliments et niveaux FODMAP détaillés',
        'Encyclopédie étendue avec nouveaux articles éducatifs sur la nutrition et le SII',
      ],
    },
    fixes: {
      it: [],
      en: [],
      de: [],
      es: [],
      fr: [],
    },
    improvements: {
      it: [
        'Aggiornato i18n con nuove chiavi di traduzione per sleep, foods 69-90 e changelog',
        'Migliorata la copertura traduttiva in tutte e 5 le lingue',
      ],
      en: [
        'Updated i18n with new translation keys for sleep, foods 69-90, and changelog',
        'Improved translation coverage across all 5 languages',
      ],
      de: [
        'i18n mit neuen Übersetzungsschlüsseln für Sleep, Lebensmittel 69-90 und Changelog aktualisiert',
        'Verbesserte Übersetzungsabdeckung in allen 5 Sprachen',
      ],
      es: [
        'i18n actualizado con nuevas claves de traducción para sleep, alimentos 69-90 y changelog',
        'Mejorada la cobertura de traducción en los 5 idiomas',
      ],
      fr: [
        'i18n mis à jour avec les nouvelles clés de traduction pour sleep, aliments 69-90 et changelog',
        'Amélioration de la couverture de traduction dans les 5 langues',
      ],
    },
  },
  {
    version: '2.4.0',
    date: '2026-09-28',
    features: {
      it: [
        'Nuovo componente ExerciseGif con lazy loading e fallback a immagini statiche',
        'Database esercizi espanso a 50+ con valori MET, categorie complete e muscoli target',
        'Integrazione con Fitness App (Google Fit, Apple Health, Strava, Garmin Connect) con tipi TypeScript e UI di connessione',
        'Generatore di piani di allenamento personalizzati in base a livello di attività, obiettivi, preferenze ed equipaggiamento',
        'Calcolo automatico calorie bruciate per esercizio (MET-based) e totali giornalieri/settimanali',
        'Integrazione Piano Allenamento nel Diet Plan con adattamento opzionale del target calorico giornaliero',
      ],
      en: [
        'New ExerciseGif component with lazy loading and static image fallback',
        'Expanded exercise database to 50+ items with MET values, full categories, and target muscles',
        'Fitness App integration (Google Fit, Apple Health, Strava, Garmin Connect) with TypeScript interfaces and connection UI',
        'Personalized workout plan generator based on activity level, goals, preferences, and available equipment',
        'Automatic MET-based calorie burn calculation per exercise and daily/weekly totals',
        'Workout Plan integration in Diet Plan with optional daily calorie target compensation',
      ],
      de: [
        'Neue ExerciseGif-Komponente mit Lazy Loading und Fallback auf statische Bilder',
        'Erweiterte Übungsdatenbank auf 50+ Einträge mit MET-Werten, vollständigen Kategorien und Zielmuskeln',
        'Fitness-App-Integration (Google Fit, Apple Health, Strava, Garmin Connect) mit TypeScript-Schnittstellen und Verbindungs-UI',
        'Personalisierter Trainingsplangenerator basierend auf Aktivitätslevel, Zielen, Präferenzen und Ausrüstung',
        'Automatische MET-basierte Kalorienverbrauchsberechnung pro Übung und Tages-/Wochensummen',
        'Trainingsplan-Integration in den Ernährungsplan mit optionaler Anpassung des täglichen Kalorienziels',
      ],
      es: [
        'Nuevo componente ExerciseGif con carga diferida y respaldo a imágenes estáticas',
        'Base de datos de ejercicios ampliada a más de 50 elementos con valores MET, categorías completas y músculos objetivo',
        'Integración con aplicaciones de fitness (Google Fit, Apple Health, Strava, Garmin Connect) con interfaces TypeScript y UI de conexión',
        'Generador de planes de entrenamiento personalizados según nivel de actividad, objetivos, preferencias y equipamiento',
        'Cálculo automático de calorías quemadas por ejercicio basado en MET y totales diarios/semanales',
        'Integración del plan de entrenamiento en el plan de dieta con compensación opcional del objetivo calórico diario',
      ],
      fr: [
        'Nouveau composant ExerciseGif avec chargement différé et repli sur images statiques',
        'Base de données d\'exercices étendue à plus de 50 éléments avec valeurs MET, catégories complètes et muscles cibles',
        'Intégration d\'applications de fitness (Google Fit, Apple Health, Strava, Garmin Connect) avec interfaces TypeScript et interface de connexion',
        'Générateur de plans d\'entraînement personnalisés selon le niveau d\'activité, les objectifs, les préférences et l\'équipement',
        'Calcul automatique des calories brûlées par exercice basé sur le MET et totaux journaliers/hebdomadaires',
        'Intégration du plan d\'entraînement dans le plan de régime avec compensation optionnelle de la cible calorique quotidienne',
      ],
    },
    fixes: {
      it: [],
      en: [],
      de: [],
      es: [],
      fr: [],
    },
    improvements: {
      it: [
        'Supporto multi-equipaggiamento per esercizi nel piano di allenamento',
        'Aggiornato componente DaySummary per mostrare calorie bruciate e target adattato',
      ],
      en: [
        'Multi-equipment support for exercises in workout plan',
        'Updated DaySummary component to display burned calories and adjusted target',
      ],
      de: [
        'Unterstützung für mehrere Ausrüstungsarten pro Übung im Trainingsplan',
        'Aktualisierte DaySummary-Komponente zur Anzeige verbrannter Kalorien und angepasster Ziele',
      ],
      es: [
        'Soporte para múltiples equipos por ejercicio en el plan de entrenamiento',
        'Componente DaySummary actualizado para mostrar calorías quemadas y objetivo ajustado',
      ],
      fr: [
        'Support multi-équipements pour les exercices dans le plan d\'entraînement',
        'Composant DaySummary mis à jour pour afficher les calories brûlées et la cible ajustée',
      ],
    },
  },
  {
    version: '2.3.0',
    date: '2026-09-28',
    features: {
      it: [
        'Sistema Ricette completo con oltre 20 ricette italiane/mediterranee bilanciate per IBS/FODMAP',
        'Pagina di dettaglio ricetta dedicata con navigazione a schede (Dettagli, Valori Nutrizionali, Preparazione)',
        'Card ricetta con breakdown sintetico di calorie e macronutrienti (P/C/F)',
        'Link interattivi dagli ingredienti delle ricette alle schede approfondite del database alimenti',
        'Integrazione diretta per esportare gli ingredienti nella Lista della Spesa e nel Piano Alimentare',
        'Modalità di importazione ricette manuale, da URL web e da foto con placeholder OCR',
      ],
      en: [
        'Complete Recipe System with 20+ authentic Italian/Mediterranean IBS/FODMAP friendly recipes',
        'Dedicated recipe detail page with tabbed views (Details, Nutrition facts, Instructions)',
        'Recipe cards displaying aggregated calories and macro breakdown (P/C/F)',
        'Interactive food links connecting recipe ingredients directly to the Food Database',
        'Direct integration to add ingredients to Shopping List and Diet Plan',
        'Recipe input options: manual creation, URL import, and photo OCR placeholder',
      ],
      de: [
        'Vollständiges Rezeptsystem mit über 20 authentischen italienischen/mediterranen Rezepten für Reizdarmsyndrom/FODMAP',
        'Eigene Rezeptdetailseite mit Registerkarten (Details, Nährwerte, Zubereitung)',
        'Rezeptkarten mit aggregierten Kalorien- und Makronährstoffwerten (P/K/F)',
        'Interaktive Links von Rezeptzutaten zur Lebensmitteldatenbank',
        'Direkter Export von Zutaten in Einkaufsliste und Ernährungsplan',
        'Optionen zur Rezepterfassung: Manuell, per URL und per Foto-OCR',
      ],
      es: [
        'Sistema completo de Recetas con más de 20 recetas mediterráneas adaptadas a SII/FODMAP',
        'Página de detalle dedicada con pestañas de navegación (Detalles, Nutrición, Preparación)',
        'Tarjetas de recetas con desglose agregado de calorías y macronutrientes (P/C/G)',
        'Enlaces interactivos desde los ingredientes de recetas a la base de datos de alimentos',
        'Integración para exportar a Lista de la Compra y Plan Dietético',
        'Múltiples métodos de entrada: manual, por URL e importación por foto OCR',
      ],
      fr: [
        'Système complet de Recettes avec plus de 20 recettes méditerranéennes adaptées au SII/FODMAP',
        'Page détaillée de recette avec navigation par onglets (Détails, Nutrition, Préparation)',
        'Cartes de recettes avec résumé des calories et des macronutriments (P/G/L)',
        'Liens interactifs des ingrédients vers la base de données alimentaire',
        'Ajout direct des ingrédients à la liste de courses et au plan alimentaire',
        'Modes de saisie de recettes : manuel, par URL et par photo OCR',
      ],
    },
    fixes: {
      it: [],
      en: [],
      de: [],
      es: [],
      fr: [],
    },
    improvements: {
      it: [
        'Aggiornato il routing delle ricette con react-router-dom',
        'Migliorata la persistenza e reattività delle ricette personalizzate in localStorage',
      ],
      en: [
        'Updated recipe routing with react-router-dom',
        'Improved custom recipe persistence and reactivity in localStorage',
      ],
      de: [
        'Rezept-Routing mit react-router-dom aktualisiert',
        'Verbesserte Speicherung und Reaktionsfähigkeit benutzerdefinierter Rezepte',
      ],
      es: [
        'Enrutamiento de recetas actualizado con react-router-dom',
        'Mejorada la persistencia y reactividad de recetas personalizadas',
      ],
      fr: [
        'Routage des recettes mis à jour avec react-router-dom',
        'Amélioration de la persistance des recettes personnalisées',
      ],
    },
  },
  {
    version: '2.2.1',
    date: '2026-09-27',
    features: {
      it: [],
      en: [],
      de: [],
      es: [],
      fr: [],
    },
    fixes: {
      it: [
        'Risolto layout shift causato dalla scrollbar con scrollbar-gutter: stable',
        'Rimosso blocco scroll body quando InfoPopup è aperto',
        'Corretta etichetta duplicata nella sezione medicinali',
      ],
      en: [
        'Fixed layout shift caused by scrollbar with scrollbar-gutter: stable',
        'Removed body scroll lock when InfoPopup is open',
        'Fixed duplicate label in medications section',
      ],
      de: [
        'Layout-Verschiebung durch Scrollbar mit scrollbar-gutter: stable behoben',
        'Body-Scroll-Sperre beim Öffnen von InfoPopup entfernt',
        'Doppelte Beschriftung im Medikamenten-Bereich korrigiert',
      ],
      es: [
        'Corregido el desplazamiento del diseño causado por la barra de desplazamiento con scrollbar-gutter: stable',
        'Eliminado el bloqueo de desplazamiento del body cuando InfoPopup está abierto',
        'Corregida la etiqueta duplicada en la sección de medicamentos',
      ],
      fr: [
        'Correction du décalage de mise en page causé par la barre de défilement avec scrollbar-gutter: stable',
        'Suppression du verrouillage du défilement du body lors de l\'ouverture d\'InfoPopup',
        'Correction de l\'étiquette en double dans la section médicaments',
      ],
    },
    improvements: {
      it: [
        'Ridotti i delay hover InfoPopup (50ms apertura, 100ms chiusura)',
        'Titolo InfoPopup ora in viola per maggiore visibilità',
        'Chip condizioni di salute e allergeni riprogettati senza checkbox in stile pill',
        'Rimosso testo "(adattamento dieta)" dalle traduzioni sezione condizioni',
        'Aggiornato branding app da "IBS Nutrition" a "FoodMapper"',
        'Migliorata navigazione mobile con layout grid responsivo (2 colonne su mobile, 4 su tablet, flex su desktop)',
        'Aggiornate descrizioni livelli di attività fisica con frequenze esplicite in tutte le lingue',
      ],
      en: [
        'Reduced InfoPopup hover delays (50ms open, 100ms close)',
        'InfoPopup title now in purple for better visibility',
        'Health conditions and allergen chips redesigned without checkboxes in pill style',
        'Removed "(diet adaptation)" text from conditions section translations',
        'Updated app branding from "IBS Nutrition" to "FoodMapper"',
        'Improved mobile navigation with responsive grid layout (2 columns on mobile, 4 on tablet, flex on desktop)',
        'Updated physical activity level descriptions with explicit frequencies in all languages',
      ],
      de: [
        'InfoPopup-Hover-Verzögerungen reduziert (50ms Öffnen, 100ms Schließen)',
        'InfoPopup-Titel jetzt in Lila für bessere Sichtbarkeit',
        'Gesundheitszustands- und Allergen-Chips ohne Kontrollkästchen im Pill-Stil neu gestaltet',
        'Text "(Diätanpassung)" aus Übersetzungen der Bedingungssektion entfernt',
        'App-Branding von "IBS Nutrition" zu "FoodMapper" aktualisiert',
        'Verbesserte mobile Navigation mit responsivem Grid-Layout (2 Spalten auf Mobilgeräten, 4 auf Tablets, Flex auf Desktop)',
        'Beschreibungen der körperlichen Aktivitätsstufen mit expliziten Häufigkeiten in allen Sprachen aktualisiert',
      ],
      es: [
        'Reducidos los retrasos de hover de InfoPopup (50ms apertura, 100ms cierre)',
        'Título de InfoPopup ahora en violeta para mejor visibilidad',
        'Chips de condiciones de salud y alérgenos rediseñados sin casillas de verificación en estilo píldora',
        'Eliminado el texto "(adaptación de la dieta)" de las traducciones de la sección de condiciones',
        'Actualizado el branding de la app de "IBS Nutrition" a "FoodMapper"',
        'Mejorada la navegación móvil con diseño de cuadrícula responsivo (2 columnas en móvil, 4 en tablet, flex en escritorio)',
        'Actualizadas las descripciones de los niveles de actividad física con frecuencias explícitas en todos los idiomas',
      ],
      fr: [
        'Réduits les délais de survol InfoPopup (50ms ouverture, 100ms fermeture)',
        'Titre InfoPopup maintenant en violet pour une meilleure visibilité',
        'Puces de conditions de santé et d\'allergènes redessinées sans cases à cocher en style pilule',
        'Supprimé le texte "(adaptation du régime)" des traductions de la section conditions',
        'Mise à jour du branding de l\'application de "IBS Nutrition" à "FoodMapper"',
        'Amélioration de la navigation mobile avec mise en page grille responsive (2 colonnes sur mobile, 4 sur tablette, flex sur desktop)',
        'Descriptions des niveaux d\'activité physique mises à jour avec fréquences explicites dans toutes les langues',
      ],
    },
  },
  {
    version: '2.2.0',
    date: '2026-09-27',
    features: {
      it: [
        'Riconoscimento farmaci con popup modale configurazione terapia completa (dosaggio, frequenza, orari)',
        'Sistema di notifica promemoria farmaci',
        'Calcolo avanzato dell\'impatto dei farmaci sui fabbisogni di micronutrienti e idratazione',
        'Banner permanente su dieta low-FODMAP e lattosio',
      ],
      en: [
        'Medication recognition with complete therapy configuration modal popup (dosage, frequency, schedule)',
        'Medication reminder notification system',
        'Advanced calculation of medication impact on micronutrient and hydration needs',
        'Permanent banner on low-FODMAP and lactose diet',
      ],
      de: [
        'Medikamentenerkennung mit Modal-Popup für vollständige Therapiekonfiguration (Dosierung, Häufigkeit, Einnahmezeiten)',
        'Erinnerungssystem für Medikamentenbenachrichtigungen',
        'Erweiterte Berechnung des Einflusses von Medikamenten auf Mikronährstoff- und Flüssigkeitsbedarf',
        'Dauerhafter Hinweis zu Low-FODMAP- und Laktose-Ernährung',
      ],
      es: [
        'Reconocimiento de medicamentos con popup modal para configuración de terapia completa (dosis, frecuencia, horarios)',
        'Sistema de notificaciones recordatorias de medicamentos',
        'Cálculo avanzado del impacto de fármacos en los requerimientos de micronutrientes e hidratación',
        'Banner permanente sobre dieta baja en FODMAP y lactosa',
      ],
      fr: [
        'Reconnaissance des médicaments avec popup modale pour configuration de thérapie complète (dosage, fréquence, horaires)',
        'Système de notification de rappel de médicaments',
        'Calcul avancé de l\'impact des médicaments sur les besoins en micronutriments et hydratation',
        'Bannière permanente sur le régime pauvre en FODMAP et le lactose',
      ],
    },
    fixes: {
      it: [
        'Risolto troncamento testi su condizioni di salute e allergeni',
        'Rimosso pulsante info duplicato per latte e derivati',
        'Ripristinata apertura popup info su hover con delay',
        'Riallineata icona info per medicinali assunti',
        'Rimosso box di ricerca farmaci superfluo',
      ],
      en: [
        'Fixed text truncation on health conditions and allergens',
        'Removed duplicated info button for milk and dairy',
        'Restored info popup opening on hover with delay',
        'Realigned info icon for taken medications',
        'Removed superfluous medication search box',
      ],
      de: [
        'Textabschneidung bei Gesundheitszuständen und Allergenen behoben',
        'Doppelte Info-Schaltfläche für Milch und Milchprodukte entfernt',
        'Öffnen von Info-Popups beim Hovern mit Verzögerung wiederhergestellt',
        'Info-Symbol für eingenommene Medikamente neu ausgerichtet',
        'Überflüssiges Medikamenten-Suchfeld entfernt',
      ],
      es: [
        'Corregido el truncamiento de texto en condiciones de salud y alérgenos',
        'Eliminado el botón de información duplicado para leche y derivados',
        'Restaurada la apertura del popup de información al pasar el cursor con retraso',
        'Realineado el icono de información para medicamentos tomados',
        'Eliminado el cuadro de búsqueda de medicamentos superfluo',
      ],
      fr: [
        'Correction de la troncature du texte sur les conditions de santé et allergènes',
        'Suppression du bouton d\'information en double pour le lait et produits laitiers',
        'Rétablissement de l\'ouverture du popup d\'information au survol avec délai',
        'Réalignement de l\'icône d\'information pour les médicaments pris',
        'Suppression de la boîte de recherche de médicaments superflue',
      ],
    },
    improvements: {
      it: [
        'Ottimizzazione layout e larghezza display',
        'Card condizioni/allergeni più spaziose e leggibili',
        'Miglioramento responsività form biometrico',
      ],
      en: [
        'Optimized layout and display width utilization',
        'More spacious and readable health conditions/allergens cards',
        'Improved responsiveness of biometric form',
      ],
      de: [
        'Optimiertes Layout und bessere Nutzung der Displaybreite',
        'Geräumigere und lesbarere Karten für Gesundheitszustände/Allergene',
        'Verbesserte Reaktionsfähigkeit des biometrischen Formulars',
      ],
      es: [
        'Optimización del diseño y aprovechamiento del ancho de pantalla',
        'Tarjetas de condiciones/alérgenos más amplias y legibles',
        'Mejora de la capacidad de respuesta del formulario biométrico',
      ],
      fr: [
        'Optimisation de la mise en page et de l\'utilisation de la largeur d\'affichage',
        'Cartes de conditions/allergènes plus spacieuses et lisibles',
        'Amélioration de la réactivité du formulaire biométrique',
      ],
    },
  },
  {
    version: '1.0.0',
    date: '2026-09-20',
    features: {
      en: [
        'Initial release of IBS Nutrition App',
        'Mifflin-St Jeor basal metabolism calculator with activity multiplier',
        'Low-FODMAP food database with Italian and English support',
        'Educational hub with scientific articles on nutrition and IBS',
      ],
      it: [
        'Rilascio iniziale di IBS Nutrition App',
        'Calcolatore del metabolismo basale con equazione di Mifflin-St Jeor e moltiplicatore attività',
        'Database alimentare low-FODMAP con supporto italiano e inglese',
        'Hub educativo con articoli scientifici su nutrizione e IBS',
      ],
      de: [
        'Erstveröffentlichung der IBS Nutrition App',
        'Grundumsatzrechner nach Mifflin-St Jeor mit Aktivitätsmultiplikator',
        'FODMAP-arme Lebensmitteldatenbank mit Italienisch- und Englisch-Unterstützung',
        'Lernbereich mit wissenschaftlichen Artikeln zu Ernährung und IBS',
      ],
      es: [
        'Lanzamiento inicial de IBS Nutrition App',
        'Calculador de metabolismo basal Mifflin-St Jeor con multiplicador de actividad',
        'Base de datos de alimentos baja en FODMAP con soporte italiano e inglés',
        'Centro educativo con artículos científicos sobre nutrición y SII',
      ],
      fr: [
        'Sortie initiale de l\'application IBS Nutrition',
        'Calculateur du métabolisme de base Mifflin-St Jeor avec multiplicateur d\'activité',
        'Base de données d\'aliments pauvres en FODMAP avec support italien et anglais',
        'Centre éducatif avec articles scientifiques sur la nutrition et le SII',
      ],
    },
    fixes: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
    improvements: {
      en: [],
      it: [],
      de: [],
      es: [],
      fr: [],
    },
  },
  {
    version: '1.1.0',
    date: '2026-09-21',
    features: {
      en: [
        'Full internationalization (i18n) with external JSON locales',
        'Multi-language calculator and food filter interfaces',
        'Differential diagnosis article and expanded clinical references',
        'Markdown-based educational content for FODMAP articles',
      ],
      it: [
        'Internazionalizzazione completa (i18n) con file JSON esterni',
        'Interfacce multilingua per calcolatore e filtri alimentari',
        'Articolo sulla diagnosi differenziale e riferimenti clinici ampliati',
        'Contenuti educativi in markdown per gli articoli sui FODMAP',
      ],
      de: [
        'Vollständige Internationalisierung (i18n) mit externen JSON-Dateien',
        'Mehrsprachige Benutzeroberflächen für Rechner und Lebensmittelfilter',
        'Artikel zur Differenzialdiagnose und erweiterte klinische Referenzen',
        'Markdown-basierte Lerninhalte für FODMAP-Artikel',
      ],
      es: [
        'Internacionalización completa (i18n) con archivos JSON externos',
        'Interfaces multilingües para calculadora y filtros de alimentos',
        'Artículo de diagnóstico diferencial y referencias clínicas ampliadas',
        'Contenido educativo en markdown para artículos sobre FODMAP',
      ],
      fr: [
        'Internationalisation complète (i18n) avec fichiers JSON externes',
        'Interfaces multilingues pour le calculateur et les filtres alimentaires',
        'Article sur le diagnostic différentiel et références cliniques étendues',
        'Contenu éducatif en markdown pour les articles sur les FODMAP',
      ],
    },
    fixes: {
      en: [
        'Fixed initial zero bug in numerical form fields',
        'Updated PubMed source URLs to stable direct article links',
      ],
      it: [
        'Corretto bug dello zero iniziale nei campi numerici del modulo',
        'Aggiornati gli URL delle fonti PubMed a link diretti stabili',
      ],
      de: [
        'Fehler mit anfänglicher Null in numerischen Formularfeldern behoben',
        'PubMed-Quell-URLs auf stabile direkte Artikel-Links aktualisiert',
      ],
      es: [
        'Corregido bug de cero inicial en campos numéricos del formulario',
        'Actualizadas las URL de fuentes PubMed a enlaces directos estables',
      ],
      fr: [
        'Correction du bug du zéro initial dans les champs numériques du formulaire',
        'Mise à jour des URL sources PubMed vers des liens directs stables',
      ],
    },
    improvements: {
      en: [
        'Refactored educational data into localized article structures',
        'Improved UI layout and language switcher accessibility',
      ],
      it: [
        'Rifattorizzazione dei dati educativi in strutture di articoli localizzati',
        'Miglioramento del layout UI e accessibilità del selettore lingua',
      ],
      de: [
        'Lehrinhalte in lokalisierte Artikelstrukturen umstrukturiert',
        'Verbessertes UI-Layout und Zugänglichkeit des Sprachwechslers',
      ],
      es: [
        'Refactorización de datos educativos en estructuras de artículos localizados',
        'Mejora del diseño de la interfaz y accesibilidad del selector de idioma',
      ],
      fr: [
        'Refonte des données éducatives en structures d\'articles localisés',
        'Amélioration de la mise en page UI et de l\'accessibilité du sélecteur de langue',
      ],
    },
  },
  {
    version: '1.2.0',
    date: '2026-09-22',
    features: {
      en: [
        'Tab navigation across Calculator, Diary, Diet, Workout, Foods and Encyclopedia',
        'Daily diary with meals, symptoms, transit scale and water tracking',
        'Three-phase diet plan with generated meals and portioned macros',
        'Animated workout plan with equipment-aware exercises',
        'Device measurement tracking tab (manual entry)',
        'Seasonal food filtering by month',
        'Expanded food database to 68 low-FODMAP items with micronutrients',
      ],
      it: [
        'Navigazione a schede tra Calcolo, Diario, Dieta, Allenamento, Alimenti ed Enciclopedia',
        'Diario quotidiano con pasti, sintomi, scala del transito e tracciamento acqua',
        'Piano alimentare trifasico con pasti generati e macro porzionati',
        'Piano di allenamento animato con esercizi adattati all\'attrezzatura',
        'Scheda tracciamento misurazioni da dispositivi (inserimento manuale)',
        'Filtro stagionale degli alimenti per mese',
        'Database alimentare ampliato a 68 elementi low-FODMAP con micronutrienti',
      ],
      de: [
        'Tab-Navigation zwischen Rechner, Tagebuch, Ernährungsplan, Training, Lebensmitteln und Enzyklopädie',
        'Tägliches Tagebuch mit Mahlzeiten, Symptomen, Transit-Skala und Wasser-Tracking',
        'Dreiphasiger Ernährungsplan mit generierten Mahlzeiten und portionierten Makros',
        'Animierter Trainingsplan mit geräteabhängigen Übungen',
        'Registerkarte zur manuellen Erfassung von Gerätemessungen',
        'Saisonale Lebensmittelfilterung nach Monat',
        'Lebensmitteldatenbank auf 68 FODMAP-arme Einträge mit Mikronährstoffen erweitert',
      ],
      es: [
        'Navegación por pestañas entre Calculadora, Diario, Dieta, Entrenamiento, Alimentos y Enciclopedia',
        'Diario diario con comidas, síntomas, escala de tránsito y seguimiento de agua',
        'Plan alimentario trifásico con comidas generadas y macros porcionados',
        'Plan de entrenamiento animado con ejercicios adaptados al equipo',
        'Pestaña de seguimiento de mediciones de dispositivos (entrada manual)',
        'Filtrado estacional de alimentos por mes',
        'Base de datos de alimentos ampliada a 68 elementos bajos en FODMAP con micronutrientes',
      ],
      fr: [
        'Navigation par onglets entre Calculateur, Journal, Régime, Entraînement, Aliments et Encyclopédie',
        'Journal quotidien avec repas, symptômes, échelle de transit et suivi de l\'eau',
        'Plan alimentaire triphasé avec repas générés et macros proportionnés',
        'Plan d\'entraînement animé avec exercices adaptés à l\'équipement',
        'Onglet de suivi des mesures des appareils (saisie manuelle)',
        'Filtrage saisonnier des aliments par mois',
        'Base de données alimentaire étendue à 68 éléments pauvres en FODMAP avec micronutriments',
      ],
    },
    fixes: {
      en: [
        'Resolved horizontal scrolling issues on narrow screens',
        'Fixed text overflow in calculation result cards',
      ],
      it: [
        'Risolto lo scrolling orizzontale su schermi stretti',
        'Corretto il traboccamento del testo nelle card dei risultati di calcolo',
      ],
      de: [
        'Horizontales Scrollen auf schmalen Bildschirmen behoben',
        'Textüberlauf in Berechnungsergebnis-Karten korrigiert',
      ],
      es: [
        'Resuelto el desplazamiento horizontal en pantallas estrechas',
        'Corregido el desbordamiento de texto en las tarjetas de resultados de cálculo',
      ],
      fr: [
        'Résolution du défilement horizontal sur les écrans étroits',
        'Correction du débordement de texte dans les cartes de résultats de calcul',
      ],
    },
    improvements: {
      en: [
        'Added micronutrient progress bars and nutritional warnings in diary',
        'Persisted calculator results across sessions',
        'Improved responsive design and translation coverage',
      ],
      it: [
        'Aggiunte barre di avanzamento micronutrienti e avvisi nutrizionali nel diario',
        'Salvaggio permanente dei risultati del calcolatore tra le sessioni',
        'Migliorato il design responsivo e la copertura delle traduzioni',
      ],
      de: [
        'Mikronährstoff-Fortschrittsbalken und Ernährungshinweise im Tagebuch hinzugefügt',
        'Rechnerergebnisse sitzungsübergreifend gespeichert',
        'Responsives Design und Übersetzungsabdeckung verbessert',
      ],
      es: [
        'Añadidas barras de progreso de micronutrientes y advertencias nutricionales en el diario',
        'Resultados del calculador persistentes entre sesiones',
        'Mejorado el diseño responsive y la cobertura de traducciones',
      ],
      fr: [
        'Ajout de barres de progression des micronutriments et avertissements nutritionnels dans le journal',
        'Persistance des résultats du calculateur entre les sessions',
        'Amélioration du design responsive et de la couverture des traductions',
      ],
    },
  },
  {
    version: '1.3.0',
    date: '2026-09-23',
    features: {
      en: [
        'German, Spanish and French locale support',
        'Recent days summary and chronological ordering in diary',
        'Extended hardcoded term translations across all tabs',
      ],
      it: [
        'Supporto per le lingue tedesca, spagnola e francese',
        'Riepilogo giorni recenti e ordinamento cronologico nel diario',
        'Traduzione estesa dei termini precedentemente hardcoded in tutte le schede',
      ],
      de: [
        'Unterstützung für Deutsch, Spanisch und Französisch',
        'Zusammenfassung der letzten Tage und chronologische Sortierung im Tagebuch',
        'Erweiterte Übersetzung zuvor hartcodierter Begriffe in allen Registerkarten',
      ],
      es: [
        'Soporte para idiomas alemán, español y francés',
        'Resumen de días recientes y orden cronológico en el diario',
        'Traducción extendida de términos codificados anteriormente en todas las pestañas',
      ],
      fr: [
        'Support des langues allemand, espagnol et français',
        'Résumé des jours récents et ordre chronologique dans le journal',
        'Traduction étendue des termes précédemment codés en dur dans tous les onglets',
      ],
    },
    fixes: {
      en: [
        'Fixed grid rendering issues with long words in calculation results',
        'Corrected typo in NutritionalCalculator component imports',
        'Reduced report title length for better layout',
      ],
      it: [
        'Corretto il problema di rendering della griglia con parole lunghe nei risultati di calcolo',
        'Corretto un typo negli import del componente NutritionalCalculator',
        'Ridotta la lunghezza del titolo del report per un layout migliore',
      ],
      de: [
        'Raster-Rendering-Probleme mit langen Wörtern in Berechnungsergebnissen behoben',
        'Tippfehler in den Imports der NutritionalCalculator-Komponente korrigiert',
        'Berichtstitel verkürzt für ein besseres Layout',
      ],
      es: [
        'Corregidos problemas de renderizado de cuadrícula con palabras largas en resultados de cálculo',
        'Corregido error tipográfico en las importaciones del componente NutritionalCalculator',
        'Reducida la longitud del título del informe para un mejor diseño',
      ],
      fr: [
        'Correction des problèmes de rendu de grille avec les mots longs dans les résultats de calcul',
        'Correction d\'une faute de frappe dans les imports du composant NutritionalCalculator',
        'Réduction de la longueur du titre du rapport pour une meilleure mise en page',
      ],
    },
    improvements: {
      en: [
        'Improved translation consistency across all 5 languages',
        'Enhanced diary UI with reset buttons and vitamin details',
      ],
      it: [
        'Migliorata la coerenza delle traduzioni in tutte e 5 le lingue',
        'Migliorata l\'interfaccia del diario con pulsanti di reset e dettagli sulle vitamine',
      ],
      de: [
        'Verbesserte Übersetzungskonsistenz in allen 5 Sprachen',
        'Verbesserte Tagebuch-UI mit Reset-Buttons und Vitamindetails',
      ],
      es: [
        'Mejorada la coherencia de las traducciones en los 5 idiomas',
        'Mejorada la interfaz del diario con botones de reinicio y detalles de vitaminas',
      ],
      fr: [
        'Amélioration de la cohérence des traductions dans les 5 langues',
        'Amélioration de l\'interface du journal avec boutons de réinitialisation et détails des vitamines',
      ],
    },
  },
  {
    version: '1.4.0',
    date: '2026-09-24',
    features: {
      en: [
        'Food groups management and exclusion filters for elimination phase',
        'Pregnancy and thyroid condition support in calculator',
        'Calorie goal options: maintenance, deficit and surplus',
        'Recipe management with custom recipe editing',
      ],
      it: [
        'Gestione gruppi alimentari e filtri di esclusione per la fase di eliminazione',
        'Supporto per gravidanza e condizioni tiroidee nel calcolatore',
        'Opzioni obiettivo calorico: mantenimento, deficit e surplus',
        'Gestione ricette con modifica di ricette personalizzate',
      ],
      de: [
        'Lebensmittelgruppenverwaltung und Ausschlussfilter für die Eliminationsphase',
        'Unterstützung von Schwangerschaft und Schilddrüsenbedingungen im Rechner',
        'Kalorienzieloptionen: Erhaltung, Defizit und Überschuss',
        'Rezeptverwaltung mit benutzerdefinierter Rezeptbearbeitung',
      ],
      es: [
        'Gestión de grupos de alimentos y filtros de exclusión para la fase de eliminación',
        'Soporte para embarazo y condiciones tiroideas en la calculadora',
        'Opciones de objetivo calórico: mantenimiento, déficit y superávit',
        'Gestión de recetas con edición de recetas personalizadas',
      ],
      fr: [
        'Gestion des groupes d\'aliments et filtres d\'exclusion pour la phase d\'élimination',
        'Prise en charge de la grossesse et des conditions thyroïdiennes dans le calculateur',
        'Options d\'objectif calorique: maintien, déficit et surplus',
        'Gestion des recettes avec édition de recettes personnalisées',
      ],
    },
    fixes: {
      en: [
        'Fixed disclaimer acceptance handling on startup',
        'Corrected fitness device identifier in measurements tab',
      ],
      it: [
        'Corretta la gestione dell\'accettazione del disclaimer all\'avvio',
        'Corretto l\'identificatore del dispositivo fitness nella scheda misurazioni',
      ],
      de: [
        'Behandlung der Disclaimer-Akzeptanz beim Start korrigiert',
        'Fitnessgeräte-Identifikator in der Messregisterkarte korrigiert',
      ],
      es: [
        'Corregida la gestión de la aceptación del aviso en el inicio',
        'Corregido el identificador del dispositivo de fitness en la pestaña de mediciones',
      ],
      fr: [
        'Correction de la gestion de l\'acceptation de l\'avis de non-responsabilité au démarrage',
        'Correction de l\'identifiant de l\'appareil de fitness dans l\'onglet des mesures',
      ],
    },
    improvements: {
      en: [
        'Refactored food data structure to support allergen and micronutrient details',
        'Improved medication warning localization',
      ],
      it: [
        'Rifattorizzata la struttura dati degli alimenti per supportare allergeni e dettagli micronutrienti',
        'Migliorata la localizzazione degli avvisi sui medicinali',
      ],
      de: [
        'Lebensmitteldatenstruktur für Allergen- und Mikronährstoffdetails umstrukturiert',
        'Lokalisierung der Medikamentenwarnungen verbessert',
      ],
      es: [
        'Reestructuración de los datos de alimentos para admitir alérgenos y detalles de micronutrientes',
        'Mejorada la localización de advertencias sobre medicamentos',
      ],
      fr: [
        'Refonte de la structure des données alimentaires pour prendre en charge les allergènes et les détails des micronutriments',
        'Amélioration de la localisation des avertissements sur les médicaments',
      ],
    },
  },
  {
    version: '1.5.0',
    date: '2026-09-25',
    features: {
      en: [
        'Vitest and Playwright test suites for unit and E2E coverage',
        'GitHub Actions CI/CD pipeline',
        'Bundle analyzer and code splitting with lazy loading',
        'Safe localStorage wrapper and validation utilities',
        'App-wide React context for state management',
      ],
      it: [
        'Suite di test Vitest e Playwright per copertura unitaria ed E2E',
        'Pipeline CI/CD con GitHub Actions',
        'Analizzatore del bundle e code splitting con lazy loading',
        'Wrapper sicuro per localStorage e utility di validazione',
        'Context React a livello app per la gestione dello stato',
      ],
      de: [
        'Vitest- und Playwright-Testsuites für Unit- und E2E-Abdeckung',
        'GitHub Actions CI/CD-Pipeline',
        'Bundle-Analyzer und Code-Splitting mit Lazy Loading',
        'Sicherer localStorage-Wrapper und Validierungsutilities',
        'App-weiter React-Context für das State Management',
      ],
      es: [
        'Conjuntos de pruebas Vitest y Playwright para cobertura unitaria y E2E',
        'Pipeline CI/CD con GitHub Actions',
        'Analizador de bundle y división de código con carga diferida',
        'Wrapper seguro de localStorage y utilidades de validación',
        'Contexto React a nivel de aplicación para gestión de estado',
      ],
      fr: [
        'Suites de tests Vitest et Playwright pour la couverture unitaire et E2E',
        'Pipeline CI/CD avec GitHub Actions',
        'Analyseur de bundle et découpage de code avec chargement différé',
        'Wrapper sécurisé pour localStorage et utilitaires de validation',
        'Contexte React à l\'échelle de l\'application pour la gestion d\'état',
      ],
    },
    fixes: {
      en: [
        'Fixed setState-during-render warning in Diary component',
        'Resolved relative base path configuration for GitHub Pages',
      ],
      it: [
        'Corretto l\'avviso setState-during-render nel componente Diary',
        'Risolta la configurazione del percorso base relativo per GitHub Pages',
      ],
      de: [
        'setState-during-Render-Warnung in der Diary-Komponente behoben',
        'Relative Basispfad-Konfiguration für GitHub Pages gelöst',
      ],
      es: [
        'Corregida la advertencia setState-during-render en el componente Diary',
        'Resuelta la configuración de ruta base relativa para GitHub Pages',
      ],
      fr: [
        'Correction de l\'avertissement setState-during-render dans le composant Diary',
        'Résolution de la configuration du chemin de base relatif pour GitHub Pages',
      ],
    },
    improvements: {
      en: [
        'Memoized Diary and useDietPlan calculations for better performance',
        'Migrated i18n to HTTP backend for dynamic translation loading',
        'Added type-safe micronutrient records across the engine',
      ],
      it: [
        'Memoizzazione dei calcoli di Diary e useDietPlan per migliori prestazioni',
        'Migrazione di i18n a backend HTTP per caricamento dinamico delle traduzioni',
        'Aggiunti record tipizzati per i micronutrienti in tutto il motore',
      ],
      de: [
        'Memoisierte Diary- und useDietPlan-Berechnungen für bessere Leistung',
        'i18n auf HTTP-Backend für dynamisches Laden von Übersetzungen migriert',
        'Typensichere Mikronährstoff-Records in der gesamten Engine hinzugefügt',
      ],
      es: [
        'Cálculos memoizados de Diary y useDietPlan para mejor rendimiento',
        'Migración de i18n a backend HTTP para carga dinámica de traducciones',
        'Añadidos registros tipados de micronutrientes en todo el motor',
      ],
      fr: [
        'Calculs mémoïsés de Diary et useDietPlan pour de meilleures performances',
        'Migration d\'i18n vers un backend HTTP pour le chargement dynamique des traductions',
        'Ajout d\'enregistrements typés de micronutriments dans tout le moteur',
      ],
    },
  },
  {
    version: '1.6.0',
    date: '2026-09-26',
    features: {
      en: [
        'Developer card restored in main navigation',
        'Changelog page with localized version history',
        'Equipment-aware workout filtering',
        'Editable shopping list items',
        'Notification bell for new app versions in header',
        'Dynamic article numbering in EducationalHub',
      ],
      it: [
        'Scheda Sviluppatore ripristinata nella navigazione principale',
        'Pagina Changelog con cronologia versioni localizzata',
        'Filtraggio degli allenamenti in base all\'attrezzatura',
        'Elementi della lista della spesa modificabili',
        'Campanella delle notifiche per nuove versioni nell\'header',
        'Numerazione dinamica degli articoli nell\'EducationalHub',
      ],
      de: [
        'Entwickler-Tab in der Hauptnavigation wiederhergestellt',
        'Änderungsprotokoll-Seite mit lokalisiertem Versionsverlauf',
        'Geräteabhängige Trainingsfilterung',
        'Bearbeitbare Einkaufslisteneinträge',
        'Benachrichtigungsglocke für neue App-Versionen im Header',
        'Dynamische Artikelnummerierung im Lernbereich',
      ],
      es: [
        'Pestaña Desarrollador restaurada en la navegación principal',
        'Página de Registro de cambios con historial de versiones localizado',
        'Filtrado de entrenamientos según equipo',
        'Elementos de la lista de la compra editables',
        'Campana de notificaciones para nuevas versiones de la app en el encabezado',
        'Numeración dinámica de artículos en el Centro educativo',
      ],
      fr: [
        'Onglet Développeur restauré dans la navigation principale',
        'Page du journal des modifications avec historique des versions localisé',
        'Filtrage des entraînements selon l\'équipement',
        'Éléments de la liste de courses modifiables',
        'Cloche de notification pour les nouvelles versions de l\'application dans l\'en-tête',
        'Numérotation dynamique des articles dans le Centre éducatif',
      ],
    },
    fixes: {
      en: [
        'Fixed infinite loading after calculator results in Diet Plan',
        'Fixed calendar navigation disabled before diet plan generation',
        'Fixed "Go to calculator" button in Diet Plan and Workout Plan',
        'Fixed Changelog to display real release version and date',
      ],
      it: [
        'Corretto caricamento infinito dopo i risultati del calcolatore nel Piano Alimentare',
        'Corretta navigazione calendario disabilitata prima della generazione della dieta',
        'Corretto pulsante "Vai al calcolatore" in Dieta e Allenamento',
        'Corretto Changelog per mostrare versione e data di rilascio reali',
      ],
      de: [
        'Endloses Laden nach Rechnerergebnissen im Ernährungsplan behoben',
        'Kalendernavigation vor Ernährungsplangenerierung deaktiviert behoben',
        '"Zum Rechner gehen"-Schaltfläche in Ernährungs- und Trainingsplan behoben',
        'Änderungsprotokoll zeigt nun echte Versionsnummer und Datum an',
      ],
      es: [
        'Corregida carga infinita tras los resultados del calculador en Plan Alimentario',
        'Corregida navegación del calendario desactivada antes de generar la dieta',
        'Corregido botón "Ir al calculador" en Dieta y Entrenamiento',
        'Corregido Registro de cambios para mostrar la versión y fecha de lanzamiento reales',
      ],
      fr: [
        'Correction du chargement infini après les résultats du calculateur dans le Plan alimentaire',
        'Correction de la navigation du calendrier désactivée avant la génération du régime',
        'Correction du bouton "Aller au calculateur" dans Régime et Entraînement',
        'Correction du journal des modifications pour afficher la vraie version et la date de publication',
      ],
    },
    improvements: {
      en: [
        'Improved diet plan state initialization when calculator results are available',
        'Localizations completed for developer links and changelog entries',
        'Real repository data and version pulled from package.json',
      ],
      it: [
        'Migliorata l\'inizializzazione dello stato del piano alimentare quando i risultati del calcolatore sono disponibili',
        'Completata la localizzazione dei link sviluppatore e delle voci del changelog',
        'Dati reali del repository e versione letti da package.json',
      ],
      de: [
        'Verbesserte Initialisierung des Ernährungsplan-Status bei verfügbaren Rechnerergebnissen',
        'Lokalisierung von Entwicklerlinks und Änderungsprotokolleinträgen abgeschlossen',
        'Echte Repository-Daten und Version aus package.json bezogen',
      ],
      es: [
        'Mejorada la inicialización del estado del plan alimentario cuando los resultados del calculador están disponibles',
        'Localizaciones completadas para enlaces de desarrollador y entradas del registro de cambios',
        'Datos reales del repositorio y versión obtenidos de package.json',
      ],
      fr: [
        'Amélioration de l\'initialisation de l\'état du plan alimentaire lorsque les résultats du calculateur sont disponibles',
        'Localisations terminées pour les liens développeur et les entrées du journal des modifications',
        'Données réelles du dépôt et version tirées de package.json',
      ],
    },
  },
  {
    version: '2.0.0',
    date: '2026-09-27',
    features: {
      en: [
        'Complete UI redesign of NutritionalCalculator with responsive layout fixes',
        'Structured medication selector with dosage, frequency, and time scheduling',
        'Medication reminder system with browser notifications',
        'Active conditions banner showing real-time effects in calculator results',
        'Improved button layouts with proper text truncation and InfoPopup positioning',
        'Removed double rounding in calorie calculations for consistency with diet plan',
        'Enhanced eutirox/levothyroxine detection in medication warnings',
      ],
      it: [
        'Ridisegno completo dell\'interfaccia di NutritionalCalculator con fix layout responsive',
        'Selettore farmaci strutturato con dosaggio, frequenza e orari',
        'Sistema reminder farmaci con notifiche browser',
        'Banner condizioni attive che mostra effetti in tempo reale nei risultati',
        'Layout bottoni migliorati con troncamento testo e posizionamento InfoPopup corretto',
        'Rimosso doppio arrotondamento calorie per coerenza con piano alimentare',
        'Migliorato rilevamento eutirox/levotiroxina negli avvisi farmaci',
      ],
      de: [
        'Komplette UI-Überarbeitung des NutritionalCalculator mit responsiven Layout-Fixes',
        'Strukturierter Medikamenten-Selektor mit Dosierung, Frequenz und Zeitplanung',
        'Medikamenten-Erinnerungssystem mit Browser-Benachrichtigungen',
        'Aktive-Bedingungen-Banner zeigt Echtzeit-Effekte in den Rechnerergebnissen',
        'Verbesserte Button-Layouts mit korrektem Text-Truncation und InfoPopup-Positionierung',
        'Doppeltes Runden bei Kalorienberechnungen entfernt für Konsistenz mit Ernährungsplan',
        'Verbesserte Eutirox/Levothyroxin-Erkennung in Medikamentenwarnungen',
      ],
      es: [
        'Rediseño completo de la UI de NutritionalCalculator con correcciones de layout responsive',
        'Selector de medicamentos estructurado con dosificación, frecuencia y horarios',
        'Sistema de recordatorios de medicamentos con notificaciones del navegador',
        'Banner de condiciones activas que muestra efectos en tiempo real en los resultados',
        'Layouts de botones mejorados con truncamiento de texto y posicionamiento InfoPopup correcto',
        'Eliminado el doble redondeo en cálculos de calorías para consistencia con plan de dieta',
        'Mejorada la detección de eutirox/levotiroxina en advertencias de medicamentos',
      ],
      fr: [
        'Refonte complète de l\'interface NutritionalCalculator avec corrections de layout responsive',
        'Sélecteur de médicaments structuré avec dosage, fréquence et planification horaire',
        'Système de rappels de médicaments avec notifications navigateur',
        'Bannière conditions actives affichant les effets en temps réel dans les résultats',
        'Layouts de boutons améliorés avec troncature de texte et positionnement InfoPopup correct',
        'Suppression du double arrondi dans les calculs de calories pour cohérence avec le plan alimentaire',
        'Amélioration de la détection eutirox/lévothyroxine dans les avertissements médicamenteux',
      ],
    },
    fixes: {
      en: [
        'Fixed horizontal scrolling issues on mobile devices',
        'Fixed text overflow in condition/allergen buttons',
        'Fixed duplicate InfoPopups on section titles',
        'Fixed calorie calculation double rounding inconsistency',
        'Fixed eutirox detection in medication warnings',
        'Fixed localStorage key consistency for disclaimer acceptance',
      ],
      it: [
        'Corretto scrolling orizzontale su dispositivi mobili',
        'Corretto traboccamento testo nei bottoni condizioni/allergeni',
        'Corretti InfoPopup duplicati sui titoli sezione',
        'Corretta inconsistenza doppio arrotondamento calorie',
        'Corretto rilevamento eutirox negli avvisi farmaci',
        'Corretta coerenza chiavi localStorage per accettazione disclaimer',
      ],
      de: [
        'Horizontales Scrollen auf Mobilgeräten behoben',
        'Textüberlauf in Bedingungs-/Allergen-Buttons behoben',
        'Doppelte InfoPopups bei Sektionsüberschriften behoben',
        'Inkonsistenz doppeltes Runden bei Kalorienberechnung behoben',
        'Eutirox-Erkennung in Medikamentenwarnungen behoben',
        'LocalStorage-Schlüssel-Konsistenz für Disclaimer-Akzeptanz behoben',
      ],
      es: [
        'Corregido desplazamiento horizontal en dispositivos móviles',
        'Corregido desbordamiento de texto en botones de condiciones/alérgenos',
        'Corregidos InfoPopups duplicados en títulos de sección',
        'Corregida inconsistencia de doble redondeo en cálculo de calorías',
        'Corregida detección de eutirox en advertencias de medicamentos',
        'Corregida consistencia de claves localStorage para aceptación de aviso',
      ],
      fr: [
        'Correction du défilement horizontal sur appareils mobiles',
        'Correction du débordement de texte dans les boutons conditions/allergènes',
        'Correction des InfoPopups dupliqués sur les titres de section',
        'Correction de l\'incohérence du double arrondi dans le calcul des calories',
        'Correction de la détection eutirox dans les avertissements médicamenteux',
        'Correction de la cohérence des clés localStorage pour l\'acceptation de la clause',
      ],
    },
    improvements: {
      en: [
        'Added version tracking in localStorage for future migrations',
        'Moved disclaimer acceptance key under foodmapper_ prefix for consistency',
        'Enhanced responsive design with min-w-0 on grid columns',
        'Improved accessibility with proper ARIA attributes on medication selector',
        'Better TypeScript types for structured medications',
      ],
      it: [
        'Aggiunto tracciamento versione in localStorage per future migrazioni',
        'Spostata chiave accettazione disclaimer sotto prefisso foodmapper_ per coerenza',
        'Design responsive migliorato con min-w-0 su colonne griglia',
        'Accessibilità migliorata con attributi ARIA corretti su selettore farmaci',
        'Migliori tipi TypeScript per farmaci strutturati',
      ],
      de: [
        'Versionsverfolgung in localStorage für zukünftige Migrationen hinzugefügt',
        'Disclaimer-Akzeptanz-Schlüssel unter foodmapper_-Präfix verschoben für Konsistenz',
        'Responsives Design mit min-w-0 auf Grid-Spalten verbessert',
        'Barrierefreiheit mit korrekten ARIA-Attributen im Medikamenten-Selektor verbessert',
        'Bessere TypeScript-Typen für strukturierte Medikamente',
      ],
      es: [
        'Añadido seguimiento de versión en localStorage para futuras migraciones',
        'Clave de aceptación de aviso movida bajo prefijo foodmapper_ para consistencia',
        'Diseño responsive mejorado con min-w-0 en columnas de cuadrícula',
        'Accesibilidad mejorada con atributos ARIA correctos en selector de medicamentos',
        'Mejores tipos TypeScript para medicamentos estructurados',
      ],
      fr: [
        'Ajout du suivi de version dans localStorage pour futures migrations',
        'Clé d\'acceptation de la clause déplacée sous préfixe foodmapper_ pour cohérence',
        'Design responsive amélioré avec min-w-0 sur colonnes de grille',
        'Accessibilité améliorée avec attributs ARIA corrects sur sélecteur médicaments',
        'Meilleurs types TypeScript pour médicaments structurés',
      ],
    },
  },
  {
    version: '2.1.0',
    date: '2026-09-27',
    features: {
      en: [
        'Medication selector with dosage, frequency, and time scheduling (MedicationSelector)',
        'Medication reminder card with browser notifications (MedicationReminder)',
        'Real diet start date (no longer hardcoded 2024-01-01)',
        'Active conditions banner in results column showing real-time effects',
      ],
      it: [
        'Selettore farmaci con dosaggio, frequenza e orari (MedicationSelector)',
        'Scheda reminder farmaci con notifiche browser (MedicationReminder)',
        'Data inizio dieta reale (non più hardcoded 2024-01-01)',
        'Banner condizioni attive nella colonna risultati con effetti in tempo reale',
      ],
      de: [
        'Medikamenten-Selektor mit Dosierung, Frequenz und Zeitplanung (MedicationSelector)',
        'Medikamenten-Erinnerungskarte mit Browser-Benachrichtigungen (MedicationReminder)',
        'Echtes Diät-Startdatum (nicht mehr hardcoded 2024-01-01)',
        'Aktive-Bedingungen-Banner in der Ergebnisspalte zeigt Echtzeit-Effekte',
      ],
      es: [
        'Selector de medicamentos con dosificación, frecuencia y horarios (MedicationSelector)',
        'Tarjeta de recordatorios de medicamentos con notificaciones del navegador (MedicationReminder)',
        'Fecha de inicio de dieta real (ya no hardcoded 2024-01-01)',
        'Banner de condiciones activas en la columna de resultados con efectos en tiempo real',
      ],
      fr: [
        'Sélecteur de médicaments avec dosage, fréquence et planification horaire (MedicationSelector)',
        'Carte de rappels de médicaments avec notifications navigateur (MedicationReminder)',
        'Date de début de régime réelle (plus hardcoded 2024-01-01)',
        'Bannière conditions actives dans la colonne résultats avec effets en temps réel',
      ],
    },
    fixes: {
      en: [
        'CRITICAL: Disclaimer localStorage key mismatch (migration ibs_disclaimer_accepted → foodmapper_disclaimer_accepted)',
        'HIGH: Fragile eutirox/levothyroxine detection (Map keyword→brand instead of parallel arrays)',
        'HIGH: Hardcoded diet start date in mealGenerator',
        'MEDIUM: Double rounding residue on estimatedTotalEnergyKcal (removed Math.round)',
        'UI: Duplicate info removed from condition/allergen section titles',
        'UI: Condition/allergen buttons - improved layout, text, and alignment',
        'UI: Responsive width - max-w-full, xl/2xl grids, biometric form 3 columns',
        'LOW: Double AppContext persistence optimized (useEffect only)',
      ],
      it: [
        'CRITICO: Mismatch chiave localStorage disclaimer (migrazione ibs_disclaimer_accepted → foodmapper_disclaimer_accepted)',
        'ALTO: Rilevamento eutirox/levotiroxina fragile (Map keyword→brand invece di array paralleli)',
        'ALTO: Data inizio dieta hardcoded in mealGenerator',
        'MEDIO: Doppio arrotondamento residuo su estimatedTotalEnergyKcal (rimosso Math.round)',
        'UI: Info duplicati rimossi dai titoli sezione condizioni/allergeni',
        'UI: Bottoni condizioni/allergeni - layout, testo e allineamento migliorati',
        'UI: Larghezza responsive - max-w-full, griglie xl/2xl, form biometrico 3 colonne',
        'BASSO: Doppia persistenza AppContext ottimizzata (solo useEffect)',
      ],
      de: [
        'KRITISCH: Disclaimer localStorage-Schlüssel-Mismatch (Migration ibs_disclaimer_accepted → foodmapper_disclaimer_accepted)',
        'HOCH: Brüchige Eutirox/Levothyroxin-Erkennung (Map Keyword→Marke statt paralleler Arrays)',
        'HOCH: Hardcodiertes Diät-Startdatum in mealGenerator',
        'MITTEL: Doppeltes Runden-Rest bei estimatedTotalEnergyKcal (Math.round entfernt)',
        'UI: Doppelte Infos aus Bedingungs-/Allergen-Sektionstiteln entfernt',
        'UI: Bedingungs-/Allergen-Buttons - verbessertes Layout, Text und Ausrichtung',
        'UI: Responsive Breite - max-w-full, xl/2xl-Gitter, biometrisches Formular 3 Spalten',
        'NIEDRIG: Doppelte AppContext-Persistenz optimiert (nur useEffect)',
      ],
      es: [
        'CRÍTICO: Desajuste de clave localStorage del aviso (migración ibs_disclaimer_accepted → foodmapper_disclaimer_accepted)',
        'ALTO: Detección frágil de eutirox/levotiroxina (Map keyword→brand en lugar de arrays paralelos)',
        'ALTO: Fecha de inicio de dieta hardcoded en mealGenerator',
        'MEDIO: Residuo de doble redondeo en estimatedTotalEnergyKcal (eliminado Math.round)',
        'UI: Info duplicados eliminados de títulos de sección condiciones/alérgenos',
        'UI: Botones condiciones/alérgenos - layout, texto y alineación mejorados',
        'UI: Ancho responsive - max-w-full, cuadrículas xl/2xl, formulario biométrico 3 columnas',
        'BAJO: Doble persistencia AppContext optimizada (solo useEffect)',
      ],
      fr: [
        'CRITIQUE: Incohérence clé localStorage disclaimer (migration ibs_disclaimer_accepted → foodmapper_disclaimer_accepted)',
        'ÉLEVÉ: Détection fragile eutirox/lévothyroxine (Map mot-clé→marque au lieu d\'arrays parallèles)',
        'ÉLEVÉ: Date de début de régime hardcoded dans mealGenerator',
        'MOYEN: Résidu double arrondi sur estimatedTotalEnergyKcal (Math.round supprimé)',
        'UI: Infos dupliquées supprimées des titres de section conditions/allergènes',
        'UI: Boutons conditions/allergènes - layout, texte et alignement améliorés',
        'UI: Largeur responsive - max-w-full, grilles xl/2xl, formulaire biométrique 3 colonnes',
        'FAIBLE: Double persistance AppContext optimisée (useEffect uniquement)',
      ],
    },
    improvements: {
      en: [
        'Calorie consistency calculator ↔ diet (rounding per goal: deficit=floor, surplus=ceil, maintenance=round to 50)',
        'Post-deploy data persistence with storage versioning and automatic migration',
        'Robust medication mapping with 7 keywords for levothyroxine (eutirox, tirosint, synthroid, etc.)',
      ],
      it: [
        'Coerenza calorie calcolatore ↔ dieta (arrotondamento per goal: deficit=floor, surplus=ceil, maintenance=round a 50)',
        'Persistenza dati post-deploy con storage versioning e migrazione automatica',
        'Mapping farmaci robusto con 7 keyword per levotiroxina (eutirox, tirosint, synthroid, etc.)',
      ],
      de: [
        'Kalorienkonsistenz Rechner ↔ Ernährungsplan (Rundung pro Ziel: Defizit=floor, Überschuss=ceil, Erhaltung=round auf 50)',
        'Datenpersistenz nach Deployment mit Storage-Versionierung und automatischer Migration',
        'Robustes Medikamenten-Mapping mit 7 Keywords für Levothyroxin (eutirox, tirosint, synthroid, etc.)',
      ],
      es: [
        'Consistencia de calorías calculador ↔ dieta (redondeo por objetivo: déficit=floor, superávit=ceil, mantenimiento=round a 50)',
        'Persistencia de datos post-despliegue con versionado de storage y migración automática',
        'Mapeo de medicamentos robusto con 7 keywords para levotiroxina (eutirox, tirosint, synthroid, etc.)',
      ],
      fr: [
        'Cohérence calories calculateur ↔ régime (arrondi par objectif: déficit=floor, surplus=ceil, maintien=round à 50)',
        'Persistance des données post-déploiement avec versioning storage et migration automatique',
        'Mapping médicaments robuste avec 7 mots-clés pour lévothyroxine (eutirox, tirosint, synthroid, etc.)',
      ],
    },
  },
];
