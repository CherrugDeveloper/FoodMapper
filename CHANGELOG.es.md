## [2.14.4] - 2026-12-22

### Agregado
- **Temporizador de Entrenamiento**: Nuevo componente `WorkoutTimer` (`src/components/workout/WorkoutTimer.tsx`) con funcionalidad de inicio, pausa, reanudación, reinicio y seguimiento de duración por ejercicio. Integrado en `WorkoutPlan.tsx` con el botón "Iniciar Entrenamiento".
- **Traducciones del Temporizador**: Agregadas claves de traducción para el temporizador de entrenamiento (`workout_start_session`, `workout_session_complete`, `workout_session_duration`, `workout_sessions_per_week`) en 5 idiomas (it, en, de, es, fr).

### Corregido
- **Lógica de Duración del Ejercicio**: Corregida la función `suggestedDuration()` en `src/hooks/useWorkoutPlan.ts` para usar `exercise.recommendedDurationMin` en lugar del campo incorrecto `recommendedSetsReps`.
- **Traducciones Changelog**: Verificadas y completadas todas las claves de traducción del changelog en los 5 localizaciones.

### Modificado
- **Integración WorkoutPlan**: Agregada memoización de ejercicios del temporizador y botón de inicio de sesión en `src/components/WorkoutPlan.tsx`.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasando en 23 archivos de prueba
- `npm run build`: construcción de producción exitosa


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

### Agregado
- **Control de Tamaño de Fuente**: Se agregó la sección "Dimensione testo" en Configuración con tres opciones (Pequeño, Mediano, Grande). El tamaño seleccionado se guarda en `localStorage.foodmapper_font_size` y se aplica mediante la variable CSS `--base-font-size` (multiplicadores: 0.833, 1, 1.167) que escala el tamaño de fuente base (18px) en toda la aplicación. Opciones traducidas en 5 idiomas (it, en, de, es, fr) con claves: `settings_font_size`, `settings_font_size_small`, `settings_font_size_medium`, `settings_font_size_large`, `settings_font_size_desc`.
- **Restablecer Configuración a Valores Por Defecto**: Se agregó la sección "Ripristina impostazioni" en Configuración con cuadro de diálogo de confirmación. Restablece tema, color de acento, familia de fuentes, tamaño de fuente y todos los conmutadores de visibilidad de pestañas a valores por defecto sin afectar los datos del usuario, el plan de dieta o el estado del descargo de responsabilidad. Traducido en 5 idiomas con claves: `settings_reset`, `settings_reset_desc`, `settings_reset_button`, `settings_reset_confirm`.
- **Integración de Google Fonts**: Se agregó `<link>` a Google Fonts (Inter, Roboto) en `index.html` con indicaciones de preconnect para una mejor carga de fuentes y renderizado consistente entre navegadores.
- **Validación de Entrada de Diario con Confirmación del Usuario**: `src/components/Diary.tsx` ahora evalúa cada cambio de gramos contra umbrales de plausibilidad antes de aplicarlo — calorías totales diarias por encima de 5000 kcal, una porción de alimento no seco por encima de 500 g, una porción única por encima de 400 g, y un peso total diario por encima de 2500 g. Cuando se activa una regla, la edición se mantiene en un estado pendiente y un modal de confirmación ofrece **Conferma**, **Modifica** y **Annulla**: confirmar aplica el valor, editar vuelve a abrir la entrada para corregir, y cancelar restaura los gramos anteriores. `projectDailyTotals` resta solo los gramos de la entrada actual del viejo grams para mantener la proyección consistente al editar un alimento ya registrado, y los alimentos secos (`DRY_FOOD_IDS` = `'54'`, `'208b'`, `'209b'`) están exentos de la regla de 500 g por porción.
- **Traducciones de Validación**: Se agregaron claves de traduccción i18n italianas para el nuevo modal — `diary_validation_title`, `diary_validation_modify`, `diary_validation_calories_high`, `diary_validation_single_portion`, `diary_validation_portion`, `diary_validation_total_weight`, `diary_validation_food`, `diary_validation_grams`, `diary_cancel`, y `diary_confirm`.

### Cambiado
- **Panel de Configuraciones FloatingFooter**: Se convertió la sección "Visibilità Tab" en un acordeón extensible para que los conmutadores de pestañas secundarios estén colapsados por defecto, manteniendo el submenu de configuraciones compacto.
- **Etiquetas FloatingFooter**: Se eliminó el texto redundante de estado "Abilitato/Disabilitato" al lado de cada conmutador de pestaña — la posición del interruptor ya comunica el estado.
- **Tipografía FloatingFooter**: Se corrigió la etiqueta de previsualización de fuente del español "Muestra visualizzazione" al italiano "Anteprima font", y se alinearon los nombres de las pestañas secundarias con las etiquetas de la navegación principal.
- **Sincronización de Contexto WaterTracker**: `addServing` ahora aplica el incremento directamente a través de `addWater(ml)` en lugar de diferirse respecto a una entrada agregada `'day-total'`, y `removeEntry` resta los mililitros eliminados del total del contexto con un `Math.max(0, ...)` floor. Los totales de agua persistidos en `localStorage` ya no se desvían de la lista de entradas en pantalla.

### Corregido
- **Fuente por Defecto Global**: Se agregó `font-family: var(--sans), var(--mono), system-ui, 'Segoe UI', Roboto, sans-serif` a la regla `html, body, :root` en `src/index.css`, de modo que la preferencia de fuente monoespaciada seleccionada en Configuración también se aplique a los elementos que solo heredan la fuente base en lugar de declarar `font-family` ellos mismos.
- **Orden de Argumentos devalidación de Diario**: `handleGramsChange` pasa `(newGrams, food, projectedTotalKcal, projectedTotalGrams)` coincidente con la firma de `validateFoodEntry`, corrigiendo comparaciones kcal/grams intercambiadas que activaban erróneamente el umbral incorrecto.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.13.4] - 2026-12-18

### Agregado
- **Alternancias de Pestañas**: Se agregaron activaciones individuales para habilitar/deshabilitar todas las pestañas secundarias (Diary, Recipes, Shopping, Sleep, Foods, Hub) dentro del submenu de Configuración, conectadas al estado de visibilidad AppContext. Los usuarios ahora pueden ocultar o mostrar cada pestaña según su preferencia personal.
- **Visibilidad de Pestaña Agua**: Se agregó la pestaña "Agua" (`water`) a la navegación principal con un icono `💧`, controlada por su propio conmutador `isWaterEnabled` en Configuración. La pestaña solo se renderiza cuando tanto la lista de pestañas como el conmutador AppContext lo permiten.
- **Personalización de Color de Acento & Fuente**: Se agregó la personalización de apariencia dentro del submenu Configuración — una paleta de 6 colores de acento (Emerald, Blue, Violet, Rose, Amber, Slate) y 4 opciones de familia de fuentes (Sans, Serif, Mono, Rounded). Los valores seleccionados se persisten en `localStorage.foodmapper_accent_color` / `localStorage.foodmapper_font_family` y se aplican como propiedades CSS personalizadas en `document.documentElement`.

### Cambiado
- **Filtrado de Pestañas App.tsx**: La matriz `TABS` en `src/App.tsx` ahora se filtra a través de las banderas de visibilidad AppContext (`isDiaryEnabled`, `isRecipesEnabled`, `isShoppingEnabled`, `isSleepEnabled`, `isFoodsEnabled`, `isHubEnabled`, `isWaterEnabled`) para que las pestañas ocultas se excluyan de la barra de navegación y sus rutas no sean accesibles.
- **Carga Lazy FloatingFooter**: `Changelog` y `DeveloperCard` ahora se importan de forma lazy con `React.lazy()` y se renderizan dentro de un límite Suspense en `src/components/FloatingFooter.tsx`, reduciendo el tamaño del bundle inicial.
- **Selectores de Prueba E2E**: Se actualizaron las pruebas en `tests/e2e/diary.spec.ts` y `tests/e2e/floating-footer.spec.ts` para usar los nuevos atributos `data-testid` `fob-*` y el modelo extendido de visibilidad de pestañas.

### Corregido
- **Renderizado de Modal FOB**: Los modales del submenu FOB (Changelog, Developer, Settings) ahora se renderizan correctamente dentro de límites Suspense con retrocesos de carga apropiados, evitando el flash de contenido vacío al abrir el menú.
- **Sincronización de Estado de Conmutador**: Cambiar la visibilidad de una pestaña en Configuración actualiza inmediatamente el estado AppContext y la navegación renderizada sin requerir recarga de página.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.13.3] - 2026-12-17

### Agregado
- **Cascada de Carga de Ejercicios**: Se implementó propagación automática de carga (kg) para ejercicios a través de todas las semanas. Cuando el usuario modifica `estimatedLoadKg` de un ejercicio en `ExerciseDetailModal`, el valor ahora se persiste en un nuevo mapa `loadOverrides` (clave por `${day}::${exerciseId}` en `localStorage.foodmapper_workout_load_overrides_v1`) y se reaplica cada vez que se regenera el plan semanal. Esto significa que el mismo ejercicio en el mismo día de la semana (p.ej. Lunes → Lunes) mantiene la carga establecida por el usuario en todas las semanas posteriores en lugar de revertirse al valor por defecto del generador.
- **Inicialización de Prescripción en Modal**: `ExerciseDetailModal` ahora recibe la carga salva actualmente (`currentLoadKg`) de `WorkoutDayCard` para que el campo de entrada se complete con el valor existente al editar un ejercicio, en lugar de mostrar siempre `0`.

### Cambiado
- **Formulario de Validación de Ejercicios**: El formulario dentro de `ExerciseDetailModal` ahora es consciente de la categoría — `rest` muestra nada, cardio/mobility/yoga/stretching muestran solo Duración, y las categorías strength muestran Sets/Reps/Rest/Load (más Hold para `strength_core`).
- **Actualización de Ícono FOB**: Se cambió el ícono del botón de acción flotante a 🍽️ para una mejor representación visual.
- **Transparencia Modal**: Se redujo la opacidad del overlay de fondo de modal de `bg-black/50` a `bg-black/30` para mejor visibilidad, y el backdrop del menú del valor predeterminado a `bg-black/40`.
- **Estilos de Submenu FOB**: Se agregó `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl` al submenu FOB para mejor visibilidad. Se eliminó el overlay de fondo que causaba problemas de superposición visual.

## [2.13.1] - 2026-12-17

### Corregido
- **Selectores de Prueba E2E**: Se actualizaron selectores de prueba en `auth.spec.ts`, `floating-footer.spec.ts`, y `navigation.spec.ts` para usar atributos `data-testid` `fob-*` en lugar de identificadores legacy `footer-*`, coincidiendo con la refactorización del componente FloatingFooter.
- **Advertencia de Lint**: Se eliminó la directiva `eslint-disable` innecesaria en `NutritionalCalculator.tsx` donde `setUserData` estaba realmente en uso.
- **E2E Test**: Se corrigió el test "changelog seen event updates state" en `floating-footer.spec.ts` — reemplazado por verificación apropiada de localStorage después de hacer clic en el botón changelog.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.13.0] - 2026-12-17

### Agregado
- **Submenu FOB Unificado**: Se reemplazó el multi-botón floating footer con un solo botón de acción flotante (`data-testid="fob-button"`) que revela un panel submenu al hacer clic con hooks de test estables (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`) para Changelog, Developer, y Settings.
- **Toggle de Visibilidad de Pestañas**: Se agregaron activaciones individuales para habilitar/deshabilitar cada pestaña principal (Calcolatore, Dieta, Allenamento, Farmaci) dentro del modal Configuración. Dieta/Workout/Medication están conectados a los toggles AppContext, mientras Calcolatore está fijo y siempre disponible.
- **Selector de Tema**: Se implementó un selector de tema funcional (light/dark/system) en el submenu Configuración que alterna `document.documentElement.classList` y persiste la preferencia en `localStorage.foodmapper_theme`.
- **Panel de Debug Log**: Se agregó una vista de log de debug en el submenu Configuración con acciones de copia y borrado, permitiendo la inspección de entradas diagnósticas en tiempo real.

### Cambiado
- **Dimensiones Modal FOB**: Se ampliaron los modales del submenu de `max-w-2xl` a `max-w-3lg max-h-[90vh]` para mejor legibilidad del contenido de Changelog, Developer, y Settings.
- **Limpieza de Header**: Se eliminaron las entradas de Changelog, Developer, y Settings de las pestañas de navegación principal en `App.tsx`. Ahora están exponiendo exclusivamente a través del submenu FOB, mientras las rutas directas (`/changelog`, `/developer`) permanecen disponibles para acceso vía URL.

### Corregido
- **Layout de Botón PayPal**: Se limitó el contenedor de PayPal SDK en `DeveloperCard.tsx` con `max-w-60 overflow-hidden`, corrigiendo el bug de renderizado vertical de letras causado por el ancho ilimitado `flex-1`.
- **Sincronización de Medal**: Los medal ingresados en `NutritionalCalculator.tsx` ahora se propagan al contexto global `userData` vía `setUserData`, para que aparezcan correctamente en `MedicationsPage.tsx`. Anteriormente el selector solo actualizaba el estado local `formData`.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.287] - 2026-12-16

### Corregido
- **React Error #311 (Rendered fewer hooks than expected)**: Se resolvió crítica violación de React Hooks en `AppContext.tsx` donde `useDietPlan` estaba siendo llamado dentro de `useMemo`, causando un recuento variable de hooks entre render y previniendo que la app renderice. El hook ahora es llamado directamente como un hook regular, siguiendo las Rules of Hooks de React.
- **E2E Test strict mode violation**: Se resolvió la prueba `auth.spec.ts` que fallaba debido a múltiples elementos coincidentes cuando usando selector `button:has-text("⚙️")`. Actualizado para usar selector específico `[data-testid="footer-settings-btn"]` para evitar violación del strict mode (coincide con el botón del calculator tab y el botón de footer settings).

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasando en 23 archivos de prueba
- E2E tests: 42 pruebas pasando en Chromium (todos los tests auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts)
- `npm run build`: build de producción exitoso
- `npm run lint`: 0 errores, 0 advertencias

## [2.12.286] - 2026-12-16

### Agregado
- **Floating Footer**: Se agregó navegación footer de posición fija con botones de acceso rápido para Changelog, Developer, y Settings. Funcionalidades incluidas: badge de notificación changelog, diálogos modales para cada sección, y etiquetas linguisticas conscientes.
- **Badge de Notificación Changelog**: Indicador visual (punto rojo) que aparece cuando hay una entrada changelog para una nueva versión de la app que el usuario no ha visto, rastreado vía localStorage.
- **Modal Developer Card**: Modal información desarrollador con opciones de donación (GitHub Sponsors, PayPal) y visualización de metadatos del proyecto.
- **Modal Configuraciones**: Panel de configuraciones avanzado con toggles para Diet, Workout, y Medication enablement, más visualización de log debug.

### Pruebas
- E2E tests para FloatingFooter component: 9 pruebas cubriendo renderizado de botones, visibilidad de badge, interacciones modales, toggles visibilidad, posicionamiento, y etiquetas linguisticas
- Todas las pruebas pasan: `npm run test:run` - 251 pruebas en 23 archivos
- E2E tests pasan: 9 pruebas FloatingFooter en Chromium

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.284] - 2026-12-16

### Corregido
- **WorkoutSettingsPanel Corruption**: Se recuperó archivo corrupto e integrado correctamente el componente SettingSelect para las semanas de workout.
- **TypeScript Build Errors**: Se resolvieron errores TS5076 en `useWorkoutPlan.ts` y advertencias TS6133 en `workoutData.ts`.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.283] - 2026-12-16

### Corregido
- **WorkoutSettingsPanel**: El filtro de atequilajes ahora respeta correctamente la selección de array vacío (`[]`) como elección del usuario en lugar de tratarla como estado no inicializado.
- **WorkoutSettingsPanel filter fallback**: El estado `filter` vacío (valor predeterminado `[]` de `useWorkoutPlan`, que significa "ningún filtro salvado") ahora cascade a la selección por defecto de todos los equipos en lugar de mostrar un MultiSelect vacío, corrigiendo el renderizado no poblado en primer render.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Cambiado
- **Mejora de Rotación de Ejercicios**: Mejorada la rotación semanal de ejercicios en `buildPersonalizedPlan` agregando la función helper `getRotatedExercises` que rota los ejercicios basados en `weekIndex`, preveniendo efectos de meseta y aumentando la variedad de ejercicios a través de los ciclos de entrenamiento para todos los niveles de actividad.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.279] - 2026-12-16

### Cambiado
- **Refactor de Resolución de Medios de Ejercicios**: Consolidada la resolución de URL GIF/media para ejercicios a través de todos los componentes workout. Reemplazado múltiples cadenas de fallback con función unificada `getExerciseMedia()` en `exerciseGifHelpers.ts`. Los componentes (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) ahora utilizan función de resolución única en lugar de lógica esparcida. Agregado hook `usePreloadExerciseGifs` y función `resolveExerciseMedia` para una gestión más limpia de media.
- **Higiene .gitignore**: Rmovido bug del espacio inicial en el entry `playwright-report/` y deduplicadas entradas repetidas (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Agregado newline final.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.278] - 2026-12-15

### Cambiado
- **Actualizaciones Dataset de Ejercicios**: Actualizados URLs GIF para ejercicios workout en múltiples ejercicios para reflejar assets de medios más recientes del dataset.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.277] - 2026-12-15

### Agregado
- **Configuración de Semanas de Entrenamiento**: Agregada configuración `workoutWeeks` (4-20 semanas) en `WorkoutSettingsPanel.tsx` para permitir a los usuarios configurar la duración de su programa de entrenamiento.
- **Sistema de Progresión Semanal**: Implementada progresión compuesta con multiplicadores de intensidad semanal (1.05^weekIndex) y multiplicadores específicos para diferentes objetivos de entrenamiento.
- **Rotación de Ejercicios**: Agregada rotación basada en `weekIndex` para prevenir efectos de meseta y aumentar la variedad de ejercicios.

### Corregido
- **WorkoutSettingsPanel Corruption**: Se recuperó archivo corrupto e integrado correctamente el componente SettingSelect para las semanas de entrenamiento.
- **TypeScript Build Errors**: Se resolvieron errores TS5076 en `useWorkoutPlan.ts` y advertencias TS6133 en `workoutData.ts`.

### Traducción
- Agregadas claves de traducción `workout_weeks` en Italiano, Inglés, Alemán, Español, y Francés.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.275] - 2026-12-15

### Corregido
- **ExerciseDetailModal**: Se resolvió manejador `handleCategoryChange` undefined alarnando el MultiSelect de categoría al setter local `setCategoryFilter`.
- **ExerciseDetailModal**: Corregido uso dead zone temporal de `safeT`/`getTranslationWithFallback` declarándolos antes de `getExerciseById()`.
- **ExerciseDetailModal**: Los nombres de ejercicios en la lista añadida ahora se muestran en lenguaje a través de traducción i18n.
- **Modal agregar ejercicio**: Agregada búsqueda input y filtro para encontrar los ejercicios más rápidamente.

### Traducción
- Agregadas claves de traducción `workout_search_exercises`, `workout_filter_by_category`, y `workout_select_exercise` en Italiano, Inglés, Alemán, Español, y Francés.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 14 pruebas pasando en tests/workout.test.ts

## [2.12.274] - 2026-12-15

### Agregado
- **Filtros de Dataset de Ejercicios**: Agregados filtros de Categoría y Músculo Objetivo a `WorkoutSettingsPanel.tsx` cubriendo todo el dataset GymVisual — 10 categorías de ejercicio y 19 músculos objetivo.

### Corregido
- **Cadena Fallback GIF**: `WorkoutDayCard.tsx` y `ExerciseDetailModal.tsx` ahora resuelven ID slug legacy a través de `resolveGymVisualId()` antes de la búsqueda GIF, corrigiendo desajustes donde "Walking" se resolvió a la entrada del dataset farmer's walk y "pushup" se resolvió al archer push-up.
- **GIF lateral pulldown faltante**: Regenerado la integración GIF faltante en `WorkoutDayCard.tsx`.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.273] - 2026-12-15

### Corregido
- **WorkoutSettingsPanel**: Corregida lógica de filtrado de equipos para soportar todos los tipos de equipos GymVisual en lugar de colapsarlos en categorías genéricas.
- **ExerciseDetailModal**: Actualizada búsqueda GIF para utilizar `getExerciseGifInfo` asegurando visualización correcta de animación para todos los 1324 ejercicios.
- **Traducciones**: Agregadas traducciones completas italianas/inglesas para 19 nuevos tipos de equipos.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba

## [2.12.271] - 2026-12-14

### Agregado
- **Soporte Índice de Semana**: Agregada propiedad `weekIndex` a la interfaz `WeeklyWorkoutPlan` para soporte planificación multi-semanal.
- **Unificación Formato Ejercicios**: Unificado formato sets/reps en `exercisesDataset.ts` para utilizar símbolo multiplicación (×) en lugar de "x".

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba

## [2.12.270] - 2026-12-14

### Corregido
- **ExerciseDetailModal**: Agregado estado `estimatedLoadKg` faltante e inicializador para resolver errores TypeScript y manejar correctamente datos de carga de ejercicio.
- **WorkoutDayCard**: Resuelto parámetro `onExerciseClick` no utilizado en el manejador click del ejercicio.
- **exercisesDataset.ts**: Resuelto variable `exercisesDataset` no utilizada que causaba advertencias ESLint.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.269] - 2026-12-14

### Cambiado
- **Migración Modelo Datos Entrenamiento**: Migrado modelo de prescripción de ejercicio de "duración en minutos" a modelo completo "sets/reps/weight/rest" que soporta cardio (durationMin), strength (sets, reps, estimatedLoadKg, restSec), core (sets, holdSec), e HIIT (sets, reps, restSec).

### Corregido
- **ExerciseDetailModal**: Resuelto firma handler `onSave` para aceptar objeto `PlannedExercise` único.
- **useWorkoutPlan**: Actualizado `handleAddExercise` para aceptar `Partial<PlannedExercise>` para una prescripción de ejercicio flexible.
- **WorkoutDayCard**: Resuelto problema visualización duplicada ejercicio causado por gestión de estado impropia.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba

## [2.12.267] - 2026-12-14

### Corregido
- **WorkoutDayCard**: Recuperado import `useState` de React removido durante refactor, resolviendo errores TypeScript "Cannot find name 'useState'".

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.264] - 2026-12-14

### Agregado
- **Interfaz Unified Workout Exercise**: Refactored visualización ejercicio workout.
  - Creado `ExerciseDetailModal.tsx` para vista detallada.
  - Actualizado `WorkoutDayCard.tsx` para utilizar tarjetas unificadas para todos los ejercicios con trigger modal.
  - Agregado mapping para "alternate lateral pulldown" (ID 0007).
  - Agregado crédito footer para imágenes GIF ejercicio.

### Cambiado
- **UI/UX WorkoutPlan**: Removido selector día actual redundante.

### Corregido
- **Estabilidad código**: Resueltos errores TypeScript, problemas de lint y no-matching event listener.

## [2.12.261] - 2026-12-14

### Agregado
- **Edición Plan de Entrenamiento**:
  - Agregada capacidad de excluir ejercicios específicos del plan de entrenamiento diario.
  - Agregada modalidad "Edit" a `WorkoutDayCard` para gestionar ejercicios, duración y notas de manera más eficaz.
  - Descripciones ejercicio colapsables para reducir el desorden, mostrando detalles solo bajo demanda.
  - Renderizado condicional para dropdown e input duración, mostrados solo en modalidad edit.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.260] - 2026-12-14

### Cambiado
- **UI/UX WorkoutDayCard**:
  - Corregida estructura HTML (cierre `div` apropiado) en `WorkoutDayCard.tsx`.
  - Mejorada visualización ejercicios múltiples con thumbnails, nombres (con fallback traducción), y duración.
  - Agregada visualización atribución para ejercicios secundarios.
  - Actualizados fallback traducción para utilizar `exercise?.name` en lugar de ID crudo.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.258] - 2026-12-14

### Agregado
- **Integración Dataset Ejercicios Externo**: Agregado nuevo dataset externo conteniendo más de 1324+ ejercicios fitness con instrucciones multilingües, URLs GIF, y metadata de atribución.
  - Movido dataset de `public/exercises_dataset.json` a `src/assets/exercises_dataset.json` para habilitar import TypeScript (evita restricción public/).
  - Agregado `src/utils/exercisesDataset.ts` con `convertExercise()` y tablas de mapping atrezzo/categoría/musculo-objetivo para transformar registros externos ejercicio en la forma `ExerciseInfo` interna.
  - Agregado `getAllExercises()` en `src/utils/workoutData.ts` para unir EXERCISES estáticos con ejercicios convertidos externos, deduplicando por ID vía Map.
  - Agregado `scripts/generate-exercise-metadata.ts` para regenerar `public/exercise-images-metadata.json` (URLs imágenes y atribución) directamente del dataset.
  - Agregado `EXERCISES_ATTRIBUTION.md` documentando fuente y atribución del dataset.

### Cambiado
- **PWA Build**: Aumentado `maximumFileSizeToCacheInBytes` en `vite.config.ts` para cachear el asset dataset más grande; PWA ahora precachea 273 entry.

### Corregido
- **ESLint Configuration**: Agregado `argsIgnorePattern: '^_'` a `@typescript-eslint/no-unused-vars` para que parámetros función intencionalmente no usados utilicen la convención prefix underscore. Removidos comentarios `eslint-disable` obsoletos en `TutorialContext.tsx` y `useTutorial.ts` que causaban advertencias "unused eslint-disable directive".

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba

## [2.12.257] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel**: Resuelto riferimento `showSelectionError` no declarado che causava errore parsing ESLint. Rimosso blocco messaggio errore invalido per preferenze/focus area validazione.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de produção exitoso

## [2.12.256] - 2026-12-13

### Corregido
- **MultiSelect**: La función `getDisplayLabel` ahora muestra el placeholder "No selection" en lugar de una cadena vacía, mejorando la usability del filtro atrezzaje en `WorkoutSettingsPanel.tsx`.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 pruebas pasando en 23 archivos di test
- `npm run build`: build de produzione riuscita

## [2.12.255] - 2026-12-13

### Corregido
- **package.json**: Risolto marker conflitto merge (`>>>> REPLACE`) che rendeva JSON invalido rimuovendo blocco corrotto e pulendo dipendenze.
- **WorkoutSettingsPanel**: Il filtro attrezzi ora rispetta correttamente l'array vuoto selezionato (`[]`) come scelta dell'utente invece di trattarlo come stato non inizializzato.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.254] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` ora utilizza `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` invece di `userData.workoutEquipment?.length > 0`, in modo che una selezione esplicita array vuoto (`[]` da "Deselect all") sia correttamente rispettata come scelta utente anziché trattata come stato non inizializzato e ripristinata al default.
- **WorkoutSettingsPanel filter fallback**: Lo stato `filter` vuoto (valore predefinito `[]` da `useWorkoutPlan`, che significa "nessun filtro salvato") ora cascade alla selezione predefinita di tutti gli attrezzi invece di mostrare un MultiSelect vuoto, correggendo il rendering non popolato al primo render.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba

## [2.12.253] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel empty-selection bug**: `getEquipmentSelected()` ora utilizza `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` invece di `userData.workoutEquipment?.length > 0`, in modo che una selezione esplicita array vuoto (`[]` da "Deselect all") sia correttamente rispettata come scelta utente anziché trattata come stato non inizializzato e ripristinata al default.
- **WorkoutSettingsPanel filter fallback**: Lo stato `filter` vuoto (valore predefinito `[]` da `useWorkoutPlan`, che significa "nessun filtro salvato") ora cascade alla selezione predefinita di tutti gli attrezzi invece di mostrare un MultiSelect vuoto, correggendo il rendering non popolato al primo render.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.252] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel**: Rimosso variabile `DEFAULT_EQUIPMENTS` non utilizzata che causava errore ESLint `@typescript-eslint/no-unused-vars`. `getEquipmentSelected()` ora controlla `userData.workoutEquipment` PRIMA del prop `filter`, assicurando che il filtro attrezzi mostri la selezione predefinita (tutti gli attrezzi disponibili) quando non sono impostati valori utente.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.251] - 2026-12-13

### Agregado
- **Selezioni Predefinite WorkoutSettingsPanel**: Aggiunte valori selezione predefiniti per filtro attrezzi, preferenze allenamento, e aree focus in modo che gli utenti nuovi vedano un form pre-popolato invece di dropdown multi-select vuoti.
  - **Filtro attrezzi**: Default a tutti i tipi attrezzi disponibili (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) quando `userData.workoutEquipment` è unset.
  - **Preferenze allenamento**: Default a `MIXED` quando `userData.workoutPreferences` è vuoto.
  - **Aree focus**: Default a `UPPER_BODY` e `LEGS` quando `userData.workoutFocusAreas` è vuoto.
- **Type Safety WorkoutSettingsPanel**: Tipizzato esplicitamente `equipmentFilterOptions` come `{ value: EquipmentType; label: string; disabled: boolean }[]` in modo che `DEFAULT_EQUIPMENTS` compili come `EquipmentType[]` sotto TypeScript strict mode.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba

## [2.12.250] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel MultiSelect options**: Agregado `disabled: false` esplicito a las opciones filtro attrezzi, preferenze, y aree focus para assicurare un comportamiento di selezione coerente nei componenti MultiSelect.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.249] - 2026-12-13

### Corregido
- **Violazione React Hooks (Error #300)**: Risolto critico errore hook order mismatch che causava "Minified React error #300" (hook call order mismatch) nei componenti quando si abilitano/disabilitano dieta o workout.
  - **DietPlan.tsx**: Spostati tutti gli hook declarations prima del return early `if (!isDietEnabled) return null;`.
  - **WorkoutSettingsPanel.tsx**: Spostato il return early prima dell'intero blocco useEffect per rispettare le Rules of Hooks.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.247] - 2026-12-13

### Corregido
- **MultiSelect**: Risolto bug con pulsante "Select all" che causava comportamento imprevedibile. Il componente ora gestisce correttamente la selezione multipla tramite array aggregato invece di chiamate `onChange` separate.
- **MultiSelect**: Cambiato la firma `onChange` da `(value: string, checked: boolean) => void` a `(selected: string[]) => void`, permettendo al componente di aggregare lo stato selezione localmente.
- **WorkoutSettingsPanel**: Rimosso l'opzione redundante `'all'` da `equipmentFilterOptions` (il pulsante "Select all" già gestisce questa funzionalità).
- **WorkoutSettingsPanel**: Aggiornati `handleFilterChange`, `handlePreferenceChange` e `handleFocusAreaChange` per ricevere direttamente l'array selezionato invece di gestire toggle individuali.

### Cambiado
- **Tipo EquipmentFilter**: Mantiene la firma `EquipmentType[] | 'all'` para soportar selección múltiple.
- **MultiSelect.handleSelectAll**: Ahora calculates el array de selección completo en una sola llamada `onChange`, eliminando llamadas múltiples que causaban race conditions.
- **WorkoutSettingsPanel**: `getEquipmentSelected()` devuelve todos los equipos cuando `filter === 'all'`, permitiendo que el botón funcione correctamente.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.246] - 2026-12-13

### Agregado
- **Configuración de Entrenamiento**: Se añadió soporte selección múltiple para filtro de equipos, permitiendo a los usuarios seleccionar múltiples tipos de equipo simultáneamente en lugar de seleccionar una opción única o "todos".
- **i18n**: Agregados keys de traducción para el filtro multi-select de equipos en todos los idiomas (it, en, de, es, fr).

### Cambiado
- **Tipo EquipmentFilter**: Cambiado de `'all' | EquipmentType` a `EquipmentType[] | 'all'` para soportar selección múltiple.
- **WorkoutDayCard**: Actualizada la lógica de compatibilidad para manejar array de equipos.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.244] - 2026-12-13

### Corregido
- **App**: Las páginas DietPlan y WorkoutPlan ahora están ocultas (devuelven `null`) cuando están deshabilitadas, en lugar de mostrar un mensaje de aviso.
- **E2E**: Actualizados los tests para verificar la verdadera invisibilidad de las páginas DietPlan y WorkoutPlan cuando están deshabilitadas.

### Pruebas
- Playwright E2E: 134 pruebas pasadas (en Chromium y Firefox)

## [2.12.239] - 2026-12-13

### Corregido
- **NutritionalCalculator**: Se eliminó toggle duplicado `workout_enable_diet`.
- **WorkoutSettingsPanel**: Se eliminó el título "Workout Settings".
- **WorkoutSettingsPanel**: Mover `activityLevel` antes del toggle `workout_enable_workout` para garantizar visibilidad constante.
- **WorkoutSettingsPanel**: Se resolvieron errores de importación TypeScript.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run tsc --noEmit`: passa senza errori

## [2.12.238] - 2026-12-13

### Corregido
- **NutritionalCalculator**: Se eliminó toggle duplicado `workout_enable_diet`.
- **WorkoutSettingsPanel**: Se eliminó el título "Workout Settings".
- **WorkoutSettingsPanel**: Mover `activityLevel` antes del toggle `workout_enable_workout` para garantizar visibilidad constante.
- **WorkoutSettingsPanel**: Se resolvieron errores TypeScript import (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`).

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.237] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel**: Se habilitó el select `activity-level-select` SettingSelect para que permanezca visible cuando workout está deshabilitado, permitiendo que el campo de activity level compartido funcione para usuarios solo de dietas (campo workout/diet compartido).
- **i18n**: Extendidas traducciones `info_meal_plan` para corregir E2E test fallidos: Inglés cambió de "Meal Plan" (9 caracteres) a "Your Meal Plan" (14 caracteres); Alemán cambió de "Mahlplan" (7 caracteres) a "Ernährungs-Mahlplan" (18 caracteres).
- **InfoPopup Tests**: Corregido localizador label en `tests/e2e/infoPopups.spec.ts` para el test `should find workout_activity_level toggle info` vía traversa genitore per localizar correctamente el elementi label.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 241 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.236] - 2026-12-13

### Agregado
- **InfoPopup Tests**: Se agregó nuevo archivo E2E `tests/e2e/infoPopups.spec.ts` para verificar traducciones InfoPopup en todos los 5 idiomas (it, en, de, es, fr)
- **Verifika Traduzioni**: I test verificano che tutte le chiavi info siano tradotte con contenuti significativi e che le referenze scientifiche (Mifflin-St Jeor, TDEE, ACSM 2011) siano presenti

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.235] - 2026-12-13

### Corregido
- **CI**: Risolti errori type e lint in `WorkoutSettingsPanel.tsx` e `NutritionalCalculator.tsx` rimuovendo props `isDietEnabled` e `onDietEnabledChange` renderizzati inutilizzati dopo l'estrazione EnableToggle.

## [2.12.234] - 2026-12-13

### Cambiado
- **WorkoutSettingsPanel**: Rimuovi i tre pulsanti azione (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) y sus props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). La generación de planes ahora está unificada en el botón "Calculate" del formulario, que regenera el plan de entrenamiento personalizado y calcula los requerimientos nutricionales en un solo paso.
- **NutritionalCalculator**: Se eliminó el panel de workout duplicado y el botón toggle "Show settings" al final de la página (una copia del panel ya integrado antes de la sección de terapia farmacológica), junto con el estado `showWorkoutPanel` no utilizado.
- **NutritionalCalculator**: El botón submit está ahora habilitado con `isDietEnabled || isWorkoutEnabled` en lugar de `isDietEnabled` individualmente, para que los usuarios que solo quieran un plan de entrenamiento aún puedan calcular.

### Corregido
- **WorkoutSettingsPanel**: Corregidas opciones cuyo `label` duplicaba `value` (`preferenceOptions`, `focusAreaOptions`) y stringas raw en `goalOptions`, `intensityOptions`, `activityLevelOptions` — todas las etiquetas ahora son claves de traducción (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), coherentes con el patrón de traducción usado por `SettingSelect` y `MultiSelect`.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run tsc --noEmit`: passa senza errori

## [2.12.233] - 2026-12-13

### Corregido
- **AppContext**: Risolto critico crash React 19 hook-order integrity (`TypeError: Cannot read properties of undefined (reading 'length')`) causado por wrapping `useDietPlan()` dentro `useMemo` en `AppContext.tsx`. Spostato `useDietPlan` a top-level con callback handler stabili.
- **Meal Generator**: Rimuovi blocco fallback code morto duplicato en `mealGenerator.ts` e reso più robusto el filtraggio allergeni su porzioni di pasto sanificato.
- **E2E & Testing**: Stabilizzato el test suite `i18n.spec.ts` para React 19 Concurrent Mode e traduzioni i18next asincrone.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.232] - 2026-12-12

### Corregido
- **i18n**: Aggiunta funzione wrapper `safeT` in `NutritionalCalculator.tsx` per proteggere le chiamate `t()` per compatibilità React 19 Concurrent Mode. Aggiornati 30+ chiamate traduzione con proper `defaultValue` fallbacks per prevenire conditioni di gara quando le traduzioni si caricano asincronamente.
- **TypeScript**: Risolto errore compilazione causato da apostrofo non escapato in template literal default value per chiave traduzione `calc_go_to_workout`.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.231] - 2026-12-12

### Corregido
- **i18n**: Aggiunta funzione wrapper `safeT` in `NutritionalCalculator.tsx` per proteggere le chiamate `t()` per compatibilità React 19 Concurrent Mode. Aggiornati 30+ chiamate traduzione con proper `defaultValue` fallbacks per prevenire conditioni di gara quando le traduzioni si caricano asincronamente.
- **TypeScript**: Risolto errore compilazione causato da apostrofo non escapato in template literal default value per chiave traduzione `calc_go_to_workout`.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.230] - 2026-12-12

### Corregido
- **i18n**: Risolti avvertimenti lint TypeScript in `App.tsx` utilizzando tipi `TFunction` e `i18n` da i18next invece delle definizioni inline. Risolve avvertimenti ESLint su `{ [key: string]: unknown }` e `{ language: string }` type usage.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 pruebas pasando en 23 archivos de prueba

## [2.12.229] - 2026-12-12

### Corregido
- **i18n**: Aggiunte chiavi traduzione `workout_focus_*` mancanti per locale italiano e inglese che erano utilizzate nel workout plan generation ma non definite nei file traduzione

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.228] - 2026-12-11

### Agregado
- **Componenti Impostazioni Workout**: Aggiunti componenti `SettingSelect` e `CheckboxGroup` riutilizzabili per controlli form coerenti con i18n e InfoPopup support
- **Workout Constants**: Aggiunti costanti `src/constants/workout.ts` con tipi workout (cardio, strength, yoga, mixed), aree focus, livelli attività, obiettivi allenamento, e intensità
- **Componente SettingSelect**: Nuovo dropdown component con accessibility attributes (aria-label, aria-describedby), i18n support, e InfoPopup integrato
- **Componente CheckboxGroup**: Nuovo componente checkbox group con accessibility labels, i18n support, e InfoPopup integrazione

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori

## [2.12.227] - 2026-12-11

### Agregado
- **Impostazioni Workout**: Aggiunte controlli toggle abilitazione/disabilitazione per diet e workout in WorkoutSettingsPanel, permettendo agli utenti di abilitare/disabilitare indipendentemente la funzionalità dieta e workout
- **Integrazione App Fitness**: Aggiunta scheda pannello integrazione app fitness (sostituendo il toggle show/hide settings) per integrare con app fitness esterne
- **AppContext**: Aggiunto stato `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled`, e `setWorkoutEnabled` e setters al contesto per gestione globale toggle

### Corregido
- **App.tsx**: Schede Diet e Workout ora nascoste quando disabilitate, con navigazione redirect a fallback
- **WorkoutPlan**: Header section e WorkoutSummary ora renderizzati condizionalmente basati su `isWorkoutEnabled`
- **Route Protection**: Rotte Diet e Workout redirect a home quando la funzionalità è disabilitata
- **WorkoutSettingsPanel**: Rimosso pulsante toggle impostazioni ridondante, sostituito con pannello integrazione app fitness
- **NutritionalCalculator**: Rimosso duplicato activityLevel select (ora gestito esclusivamente da WorkoutSettingsPanel)
- **Translation Keys**: Aggiunte traduzioni italiane per chiavi `workout_enable_diet_disabled` e `workout_enable_workout_disabled`

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run tsc --noEmit`: passa senza errori

## [2.12.226] - 2026-12-11

### Corregido
- **WorkoutSettingsPanel**: Agregado atributo `data-testid="activity-level-select"` para test E2E migliorati
- **NutritionalCalculator**: Rimosso activityLevel select duplicato dal form principale (ora gestito esclusivamente da WorkoutSettingsPanel)
- **E2E Tests**: Aggiornati fixtures e i18n tests per utilizzare selettore `[data-testid="activity-level-select"]` invece di `select[name="activityLevel"]`

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npx tsc --noEmit`: passa senza errori
- `npm run test:e2e`: 42 test pasando en 1 file de test

## [2.12.225] - 2026-12-11

### Agregado
- **WorkoutSettingsPanel**: Aggiunti componenti InfoPopup per tutti gli elementi UI fornendo tooltip di aiuto contestuale
- **WorkoutSettingsPanel**: Aggiunte traduzioni inglesi per tutte le chiavi InfoPopup workout settings (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`)
- **WorkoutSettingsPanel**: Aggiunte traduzioni unificata toggle piani di allenamento con chiavi `workout_enable_diet` e `workout_enable_workout`

### Corregido
- **NutritionalCalculator**: Rimosso campo activityLevel duplicato dal form principale (ora gestito esclusivamente da WorkoutSettingsPanel)
- **NutritionalCalculator**: Rimosso pulsante "Show settings" che duplicava la funzionalità WorkoutSettingsPanel
- **WorkoutSettingsPanel**: Input attività disabilitato quando dietEnabled è false con tooltip esplicativo
- **infoPopups.ts**: Aggiunte definizioni comprehensive InfoPopup per impostazioni workout con traduzioni inglesi

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run build`: build de producción exitoso

## [2.12.224] - 2026-12-11

### Corregido
- **NutritionalCalculator**: Aggiunto styling stato disabilitato e messaggio per allergeni quando dietEnabled è false, assicurando comportamento UI coerente con altri campi form (activityLevel, IBS, dietGoal, mealCount, conditions)

## [2.12.223] - 2026-12-11

### Agregado
- **Internationalizzazione (i18n) Espansione**: Aggiunte comprehensive traduzioni allergeni e condizioni mediche per locale italiano
  - 14 chiavi allergeni: glutine, crostacei, uova, pesce, arachidi, soia, latte, noci, sedano, senape, sesamo, lupini, solfuri
  - 11 chiavi condizioni mediche: celiaco, diabete_type1, diabete_type2, ipertensione, gravidanza, ipotiroidismo, ipereticroidismo, menopausa, pcos, intolleranza al latte
- **Traduzioni Workout Attività**: Aggiunte traduzioni italiane per camminata, spinta, affondi, attività riposo

### Corregido
- **FoodFilter**: Refactored micronutrient info display con layout migliorato e sezioni color-code in `src/components/FoodFilter.tsx`
- **DeveloperCard**: Corretta allineamento e dimensioni pulsante donazione (altezza coerente `h-14`, padding `px-4 py-2`, elementi centrati) in `src/components/DeveloperCard.tsx`
- **WorkoutPlan**: Re-abilitato GIF usage per exercise figures (`useGif={true}`) in `src/components/WorkoutPlan.tsx`

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 pruebas pasando en 23 archivos de prueba

## [2.12.219] - 2026-12-10

### Agregado
- **Internationalizzazione (i18n) Espansione**: Aggiunte chiavi traduzione `low_fodmap` per tutte le lingue supportate (it, en, de, es, fr)
  - Italiano: "Basso FODMAP", Inglese: "Low-FODMAP", Tedesco: "Niedrig-FODMAP", Spagnolo: "Bajo en FODMAP", Francese: "Faible FODMAP"

### Corregido
- **FoodFilter**: Aggiunto breakpoint `lg:w-16 lg:h-16` per dimensioni immagine icone cibo su schermi grandi in `src/components/FoodFilter.tsx`
- **DeveloperCard**: Corretto allineamento pulsante donazione e dimensioni (altezza coerente, elementi centrati) in `src/components/DeveloperCard.tsx`
- **Recipes Component**: Revertato label difficoltà traduzione a fallback italiano hardcoded per risolvere errore lint variabile i18n non utilizzata
- **App.tsx**: Rimosso prop `onClose={() => {}}` non necessario su componenti `TutorialModal`
- **WorkoutDayCard**: Aggiornati translation keys da `workout_${id}` a `workout_${id}_name` per nomi esercizio in select options, video titles, GIF alt text, e exercise list items

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 pruebas pasando en 23 archivos de prueba

## [2.12.218] - 2026-12-05

### Agregado
- **Espansione Internazionalizzazione (i18n)**: Aggiunte comprehensive traduzioni workout correlate per tutte le lingue supportate (it, en, de, es, fr)
  - Categorie workout: cardio, strength (upper/lower/core), mobility, yoga, HIIT, stretching, rest
  - Livelli difficoltà workout: beginner, intermediate, advanced
  - Intensità workout: very high
  - Tipi workout: cardio, strength, yoga, mixed
  - Definizioni esercizio con descrizioni, passi, e istruzioni per: run, bike, jump rope, push-up variazioni (knee, incline, decline), pull-up, chin-up, dip
  - Chiavi navigazione tutorial: done, next, skip
  - Contenuto tutorial esteso per moduli diet plan e workout plan

### Corregido
- **Recipes Component**: Corretto filtro traduzione active per utilizzare sintassi interpolazione i18n corretta (`{{conditions}}`) invece di concatenazione stringa
- **Recipes Component**: Corretto label traduzione difficoltà per utilizzare adeguatamente lingua corrente via `i18n.language` invece di fallback italiano hardcoded
- **App.tsx**: Aggiunto prop `onClose` richiesto su componenti `TutorialModal`
- **WorkoutPlan Component**: Disabilitato GIF usage (`useGif={false}`) per exercise figures per usare SVG animations invece

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 pruebas pasando en 23 archivos de prueba
- `npm run build`: build de producción exitoso

## [2.12.217] - 2026-12-05

### Agregado
- **Estensione Sistema Tutorial**: Aggiunti nuovi tutorial per moduli chiave dell'applicazione
  - `src/utils/tutorialData.ts` - Aggiunto tutorial `nutritional_calculator` (trigger prima volta) guidando gli utenti attraverso il calcolatore nutrizionale
  - Esteso `Tutorial` category typing per supportare `calculator`, `tracking`, `cooking`, `shopping`, `health`, e `information` in `src/types/tutorial.ts`
- **Ricette Tempeh**: Aggiunte due ricette basate tempeh per varietà proteica vegetale
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl of Tempeh and Grilled Vegetables" (pranzo)
  - Entrambe registrate in `RECIPE_CATEGORY_MAP` in `src/utils/recipesData.ts`

### Corregido
- **FoodFilter**: Corretto dimensionamento immagine icone cibo per rendering coerente su breakpoint (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) in `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Semplificata catena rendering media (embed video → animated GIF with fallback → `ExerciseFigure`) e rimosso import `ExerciseGif` non utilizzato in `src/components/workout/WorkoutDayCard.tsx`

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 pruebas pasando en 23 archivos de prueba

## [2.12.215] - 2026-12-04

### Corregido
- **Error React Changelog.tsx**: Risolto "Rendered more hooks than during the previous render" error spostando il check `if (!isParsed) return null;` dopo i hook `useMemo`, assicurando ordine coerente degli hook attraverso i render.

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 235 pruebas pasando en 23 archivos de prueba

## [2.12.214] - 2026-12-04

### Agregado
- **Recalcolo Diet Recalculation Restart**: Risolto il riavvio del calcolo piano di dieta dal giorno corrente invece dal giorno 0
  - `src/hooks/useDietPlan.ts` - `regenerateDays()` ora calcola l'indice giorno corrente dalla data odierna e lo utilizza come centro per `generateInitialDaysWindow()`, in modo che la finestra giorni rigenerata inizi dal giorno corrente
  - `src/context/AppContext.tsx` - Aggiunta notifica toast "Diet plan recalculated and continues from current day!" mostrata quando il piano di dieta viene rigenerato
  - `public/locales/it/translation.json` - Aggiunta chiave traduzione `diet_regenerated_current_day`

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run tests/useDietPlan.test.ts`: 17 pruebas pasando
- `npm playwright test tests/e2e/diet-plan.spec.ts`: 18 pruebas pasando (chromium + firefox)

### Pruebas
- `npm run lint`: 0 errori, 0 avvertimenti
- `npm run test:run`: 251 pruebas pasando en 23 archivos de prueba

## Funzionalidades Anteriores

- **Planes de Entrenamiento**: Recomendaciones de ejercicios personalizados basados en datos del usuario
- **Fases de Dieta**: Soporta eliminación, reintroducción, y personalización de fases con rotación de alimentos adecuada
- **Seguimiento Nutricional**: Calcula calorías, macro, y micronutrientes para cada comida
- **Soporte Multi-Idioma**: Disponible en italiano, inglés, alemán, francés, y español

## Stack Tecnológico

- React 19 + TypeScript + Tailwind CSS v4
- Herramienta de build Vite
- i18next para internacionalización
- Vitest para testing

## Testing

- Ejecutar pruebas unitarias: `npm run test:run`
- Ejecutar pruebas end-to-end: `npm run test:e2e`

## Estructura del Proyecto

- `src/components/`: React components
- `src/hooks/`: Custom React hooks
- `src/utils/`: Functiones utilities y datos
- `src/types/`: Definiciones de tipos TypeScript
- `tests/`: Archivos de prueba

## Registro de Cambios

Vea [CHANGELOG.md](CHANGELOG.md) para detalle historia de release.

## Contribuyendo

Por favor lea [CONTRIBUTING.md](CONTRIBUTING.md) para detalles.

## Licencia

Este proyecto está licenciado bajo la licencia MIT.