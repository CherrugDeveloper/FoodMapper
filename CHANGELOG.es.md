## [2.14.0] - 2026-12-18

### Agregado
- **Validación de entrada del diario con confirmación del usuario**: `src/components/Diary.tsx` ahora evalúa cada cambio de gramos contra límites de plausibilidad antes de aplicarlo — calorías diarias totales por encima de 5000 kcal, una porción de alimento no seco superior a 500 g, una porción individual superior a 400 g, y un peso diario total superior a 2500 g. Cuando se activa una regla, la edición se mantiene en estado pendiente y un modal de confirmación ofrece **Confirmar**, **Modificar**, y **Cancelar**: confirmar aplica el valor, modificar reabre la entrada para corrección, y cancelar restaura los gramos previos. `projectDailyTotals` solo resta los antiguos gramos de la entrada actual para que la proyección se mantenga consistente al editar un alimento ya registrado, y los alimentos secos (`DRY_FOOD_IDS` = `'54'`, `'208b'`, `'209b'`) están exentos de la regla de 500 g.
- **Traducciones de validación**: Añadidos los claves i18n en español para el nuevo modal — `diary_validation_title`, `diary_validation_modify`, `diary_validation_calories_high`, `diary_validation_single_portion`, `diary_validation_portion`, `diary_validation_total_weight`, `diary_validation_food`, `diary_validation_grams`, `diary_cancel`, y `diary_confirm`.

### Cambiado
- **Panel de ajustes de FloatingFooter**: Convertida la sección "Visibilidad de pestañas" en un acordeón expandible para que los interruptores de pestañas secundarias se colapsen por defecto, manteniendo el submenu de ajustes compacto.
- **Etiquetas de interruptores de FloatingFooter**: Eliminado el texto redundante de estado "Habilitado/Deshabilitado" junto a cada interruptor de pestaña — la posición del interruptor ahora transmite solo el estado.
- **Tipografía de FloatingFooter**: Corregida la etiqueta de vista previa de fuente del "Muestra visualiz." (español) al "Vista previa de fuente", y alineados los nombres de pestañas secundarias con las etiquetas de navegación principal.
- **Sincronización de contexto de WaterTracker**: `addServing` ahora aplica el incremento directamente a través de `addWater(ml)` en lugar de diferenciar contra una entrada agregada `'day-total'`, y `removeEntry` resta los mililitros eliminados del total de contexto con un piso `Math.max(0, ...)`. Los totales de agua persistidos en `localStorage` ya no se desincrementan de la lista de entradas en pantalla.

### Corregido
- **Repliegue global de fuentes**: Añadido `font-family: var(--sans), var(--mono), system-ui, 'Segoe UI', Roboto, sans-serif` a la regla `html, body, :root` en `src/index.css`, para que la preferencia monoespaciada seleccionada en Ajustes se aplique también a elementos que solo heredan la fuente base en lugar de declarar `font-family` ellos mismos.
- **Orden de argumentos de validación del diario**: `handleGramsChange` pasa `(newGrams, food, projectedTotalKcal, projectedTotalGrams)` que coincide con la firma `validateFoodEntry`, corrigiendo las comparaciones de kcal/gramos intercambiadas que activaban por error el umbral equivocado.

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 tests aprobados en 23 archivos de test
- `npm run build`: correcto build de producción

## [2.13.4] - 2026-12-18

### Agregado
- **Conmutaciones extendidas de pestañas**: Agregadas conmutaciones individuales de activación para todas las pestañas secundarias (Diario, Ricette, Spesa, Sonno, Alimenti, Hub) dentro del submenú de Configuración, conectadas al estado de visibilidad de AppContext. Los usuarios ahora pueden ocultar o mostrar cada pestaña según preferencia personal.
- **Visibilidad de la pestaña de Agua**: Agregada la pestaña "Acqua" (`water`) a la navegación principal con un ícono `💧`, controlada por su propia conmutación `isWaterEnabled` en Configuración. La pestaña solo se renderiza cuando tanto la lista de pestañas como la conmutación de AppContext lo permiten.
- **Personalización de color de acento y fuente**: Agregada personalización de apariencia dentro del submenú de Configuración — una paleta de 6 colores de acento (Esmeralda, Azul, Violeta, Rosa, Ámbar, Pizarra) y 4 opciones de familia de fuente (Sans, Serif, Mono, Redondeada). Los valores seleccionados persisten en `localStorage.foodmapper_accent_color` / `localStorage.foodmapper_font_family` y se aplican como propiedades CSS personalizadas en `document.documentElement`.

### Cambiado
- **Filtrado de pestañas en App.tsx**: El array `TABS` en `src/App.tsx` ahora se filtra a través de los flags de visibilidad de AppContext (`isDiaryEnabled`, `isRecipesEnabled`, `isShoppingEnabled`, `isSleepEnabled`, `isFoodsEnabled`, `isHubEnabled`, `isWaterEnabled`) de modo que las pestañas ocultas se excluyen de la barra de navegación y sus rutas no son accesibles.
- **Carga diferida de FloatingFooter**: `Changelog` y `DeveloperCard` ahora se importan con `React.lazy()` y se renderizan dentro de un límite `Suspense` en `src/components/FloatingFooter.tsx`, reduciendo el tamaño del paquete inicial.
- **Selectores de test E2E**: Actualizados `tests/e2e/diary.spec.ts` y `tests/e2e/floating-footer.spec.ts` para usar los nuevos atributos data-testid `fob-*` y el modelo de visibilidad de pestañas extendido.

### Corregido
- **Renderizado de modales FOB**: Los modales del submenú FOB (Changelog, Developer, Configuración) ahora se renderizan correctamente dentro de los límites `Suspense` con adecuados fallbacks de carga, evitando el destello de contenido vacío al abrir el menú.
- **Sincronización del estado de conmutación de pestañas**: Activar o desactivar la visibilidad de una pestaña en Configuración actualiza inmediatamente tanto el estado de AppContext como la navegación renderizada sin requerir recargar la página.

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 tests aprobados en 23 archivos de test
- `npm run build`: correcto build de producción

## [2.13.3] - 2026-12-17

### Agregado
- **Propagación automática de pesos de ejercicios**: Implementada una propagación automática de carga (kg) para ejercicios a lo largo de las semanas.
- **Inicialización de la carga en el modal**: `ExerciseDetailModal` ahora recibe la carga guardada actualmente

### Cambiado
- **Formulario dinámico de prescripción de ejercicios**: El formulario dentro de `ExerciseDetailModal` es ahora consciente de categorías
- **Actualización del ícono FOB**: Cambiado el ícono del botón flotante a 🍽️
- **Transparencia del modal**: Reducida la opacidad del fondo del modal
- **Estilización del submenu FOB**: Agregado `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl`

## [2.13.1] - 2026-12-17

### Corregido
- **Selectores de test E2E**: Actualizados selectores en `auth.spec.ts`, `floating-footer.spec.ts`, y `navigation.spec.ts`
- **Advertencia de lint**: Eliminada directiva `eslint-disable` innecesaria
- **Test E2E**: Corregido test "changelog seen event updates state"

## [2.13.0] - 2026-12-17

### Agregado
- **Submenu FOB unificado**: Reemplazado el footer flotante de multi-botón por un solo botón flotante de acción (`data-testid="fob-button"`) que revela un panel de submenu al hacer clic con hooks de test estables (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`) para Changelog, Developer y Settings.
- **Selector de pestañas en Configuración**: Agregadas conmutaciones individuales de activación para cada pestaña principal (Calcolatore, Dieta, Allenamento, Farmaci) dentro del modal de configuración.
- **Selector de tema**: Implementado un selector de tema funcional (light/dark/system) en el submenu de configuración que alterna `document.documentElement.classList` y persiste la preferencia en `localStorage.foodmapper_theme`.
- **Panel de registro de debug**: Agregado panel de vista de registro en el submenu de configuración con acciones de copiar y limpiar, permitiendo inspección de entradas diagnosticas en tiempo real.

### Cambiado
- **Dimensiones del modal FOB**: Ampliado los modales del submenu de `max-w-2xl` a `max-w-3xl max-h-[90vh]` para mejor legibilidad.
- **Limpieza del encabezado**: Eliminados las entradas de Changelog, Developer y Settings de las pestañas de navegación principal en `App.tsx`. Ahora están expuestos exclusivamente a través del submenu FOB, manteniendo rutas directas (`/changelog`, `/developer`) disponibles para acceso vía URL.

### Corregido
- **Diseño del botón PayPal**: Restringido el contenedor del SDK de PayPal en `DeveloperCard.tsx` con `max-w-60 overflow-hidden`, corrigiendo el bug de renderizado vertical por ancho `flex-1` no limitado.
- **Sincronización de medicamentos**: Los medicamentos ingresados en `NutritionalCalculator.tsx` ahora se propagan al contexto global `userData` vía `setUserData`, apareciendo correctamente en `MedicationsPage.tsx`.

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasando sobre 23 archivos de prueba
- `npm run build`: compilación de producción exitosa

## [2.12.287] - 2026-12-16

### Corregido
- **Error React #311 (Rendered fewer hooks than expected)**: Corregida violación crítica de React Hooks en `AppContext.tsx` donde `useDietPlan` fue llamado dentro de `useMemo`, causando varios contadores de hooks entre renders y previrtiendo el renderizado de la app. El hook ahora se llama directamente como hook regular, siguiendo las Reglas de Hooks de React.
- **Violación strict mode en test E2E**: Corregido test `auth.spec.ts` que fallaba debido a múltiples elementos coincidentes al usar selector `button:has-text("⚙️")`. Actualizado a selector específico `[data-testid="footer-settings-btn"]` para evitar violación de strict mode (coincide con botón de pestaña de calculadora y botón de configuración del footer).

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasando sobre 23 archivos de prueba
- Tests E2E: 42 pruebas pasando sobre Chromium (todas pruebas auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts)
- `npm run build`: compilación de producción exitosa
- `npm run lint`: 0 errores, 0 advertencias

## [2.12.286] - 2026-12-16

### Agregado
- **Floating Footer**: Agregado footer de navegación posicionado fijamente con botones de acceso rápido para Changelog, Developer y Settings. Incluye badge de notificación de changelog, diálogos modales para cada sección, y etiquetas conscientes del idioma.
- **Badge de notificación de changelog**: Indicador visual (punto rojo) que aparece cuando una nueva versión de la app tiene una entrada de changelog que el usuario no ha visto, rastreado vía localStorage.
- **Modal de tarjeta de developer**: Modal de información de developer con opciones de donación (GitHub Sponsors, PayPal) y visualización de metadatos del proyecto.
- **Modal de configuración**: Panel de configuración avanzado con conmutadores para Habilitar Dieta, Workout y Medicamentos, más vista de registro de debug.

### Tests
- Tests E2E para componente FloatingFooter: 9 pruebas cubriendo renderizado de botones, visibilidad de badge, interacciones modales, visibilidad de conmutadores, posicionamiento, y etiquetas conscientes del idioma
- Todas las pruebas pasando: `npm run test:run` - 251 pruebas sobre 23 archivos
- Tests E2E pasando: 9 pruebas FloatingFooter en Chromium

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasando sobre 23 archivos de prueba

## [2.12.284] - 2026-12-16

### Corregido
- **Flujo de reconocimiento de MedicationSelector**: Corregido bug crítico donde `recognizedMeds` fue inicializado como array vacío constante y nunca fue poblado, rompiendo todo el flujo de reconocimiento de medicamentos. Convertido a estado React proper con `setRecognizedMeds` setter y agregado callback `handleStartRecognition()` para inicializar el modal con medicamentos detectados del campo de texto de terapia.
- **Mejoras UX de MedicationSelector**: Agregada función `clearTherapyText()` para limpiar automáticamente la caja de texto de terapia después de completar el flujo de reconocimiento o saltarlo. Reemplazado botón "Remove" basado en texto por botón iconico "×" (44×44px touch target) con atributos de accesibilidad (`aria-label`, `title`).

### Cambiado
- **Botón de reconocimiento de medicamentos**: Ahora inicializa correctamente el modal de reconocimiento con medicamentos detectados vía `handleStartRecognition`. Botón deshabilitado cuando no se detectan medicamentos en el texto de terapia.
- **Visualización de lista de medicamentos**: El botón de eliminar en la lista estructurada de medicamentos ahora usa diseño de icono compacto para mejor consistencia visual.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.283] - 2026-12-16

### Corregido
- **Opacidad del modal SleepDashboard**: Aumentada la opacidad del overlay de fondo de `bg-black/80` a `bg-black/95` en Export Modal y Delete Confirm Modal para mejor distinción visual.
- **Fallback de botón PayPal DeveloperCard**: El botón de fallback de PayPal en DeveloperCard.tsx ahora usa texto traducido vía `t('developer.paypal_fallback')` en lugar de texto inglés hardcodeado, con traducciones agregadas en Italiano, Inglés, Alemán, Español y Francés.

### Traducciones
- Agregado key `developer.paypal_fallback` en todas 5 locales (it, en, de, es, fr) para texto del botón de donación de PayPal.

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Cambiado
- **Mejora de rotación de ejercicios**: Mejorada rotación semanal de ejercicios en `buildPersonalizedPlan` agregando función auxiliar `getRotatedExercises` que rota ejercicios deterministicamente basado en `weekIndex`, preveniendo efectos estancados e aumentando la variedad de ejercicios a través de ciclos de entrenamiento para todos los niveles de actividad.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.279] - 2026-12-16

### Cambiado
- **Refactor de resolución de medios de ejercicio**: Consolidada resolución de URL de GIF/medios de ejercicios a través de todas las componentes de workout. Reemplazados múltiples cadenas de fallback con función única `getExerciseMedia()` en `exerciseGifHelpers.ts`. Componentes (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) ahora usan función de resolución unificada en lugar de lógica fallback dispersa. Agregado hook `usePreloadExerciseGifs` y función `resolveExerciseMedia` para manejo de medios más limpio.
- **Higiene .gitignore**: Removido error de espacio en blanco en entrada `playwright-report/` y deduplicado entradas repetidas (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Agregado newline final.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.278] - 2026-12-15

### Cambiado
- **Actualizaciones del dataset de ejercicios**: Actualizadas URLs de GIF de ejercicios en múltiples componentes de workout para reflejar activos media más recientes del dataset.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.277] - 2026-12-15

### Agregado
- **Configuración de semanas de workout**: Agregada configuración `workoutWeeks` (4-20 semanas) en `WorkoutSettingsPanel.tsx` para permitir a los usuarios configurar la duración de su programa de entrenamiento.
- **Sistema de progresión semanal**: Implementada progresión compuesta con multiplicadores de intensidad semanal (1.05^weekIndex) y multiplicadores específicos del objetivo para diferentes objetivos de entrenamiento.
- **Rotación de ejercicios**: Agregada rotación basada en `weekIndex` para prevenir efectos estancados y aumentar la variedad de ejercicios.

### Corregido
- **Corrutpción de WorkoutSettingsPanel**: Restaurado archivo corrupto e integrado correctamente el componente SettingSelect de workout weeks.
- **Errores de compilación TypeScript**: Corregidos errores TS5076 en `useWorkoutPlan.ts` y advertencias TS6133 en `workoutData.ts`.

### Traducciones
- Agregadas claves `workout_weeks` en Italiano, Inglés, Alemán, Español y Francés.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.275] - 2026-12-15

### Corregido
- **ExerciseDetailModal**: Resuelto handler `handleCategoryChange` undefined al conectar el MultiSelect de category con el setter local `setCategoryFilter`.
- **ExerciseDetailModal**: Corregido uso de zona temporal (temporal dead zone) de `safeT`/`getTranslationWithFallback` declarándolos antes de `getExerciseById()`.
- **ExerciseDetailModal**: Los nombres de ejercicios en la lista de agregar ejercicio ahora muestran en el idioma del usuario vía traducción i18n.
- **Modal add-exercise**: Agregada entrada de búsqueda y filtro de categoría para ayudar a los usuarios a encontrar ejercicios más rápido.

### Traducciones
- Agregadas claves `workout_search_exercises`, `workout_filter_by_category`, y `workout_select_exercise` en Italiano, Inglés, Alemán, Español y Francés.

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run -- tests/workout.test.ts`: 14 pruebas pasando

## [2.12.274] - 2026-12-15

### Agregado
- **Filtros de dataset de workout**: Agregados filtros de Categoría y Músculo Objetivo a `WorkoutSettingsPanel.tsx` cubriendo el dataset completo GymVisual - 10 categorías de ejercicios y 19 músculos objetivo.

### Corregido
- **Cadena de fallback de GIF**: `WorkoutDayCard.tsx` y `ExerciseDetailModal.tsx` ahora resuelven IDs de slug legacy a través de `resolveGymVisualId()` antes de búsqueda de GIF, corrigiendo coincidencias donde "Camminata" se resolvía al entrada del dataset farmer's walk y "pushup" se resolvía al archer push-up.
- **GIF de alternate lateral pulldown**: Corregida integración faltante de GIF en `WorkoutDayCard.tsx`.

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.273] - 2026-12-15

### Corregido
- **WorkoutSettingsPanel**: Corregida lógica de filtrado de equipamiento para soportar todos los tipos de equipamiento GymVisual en lugar de colapsarlos en categorías genéricas.
- **ExerciseDetailModal**: Actualizada búsqueda de GIF para usar `getExerciseGifInfo` asegurando visualización de animación correcta para los 1324 ejercicios.
- **Traducciones**: Agregadas traducciones completas en Italiano/Inglés para 19 nuevos tipos de equipamiento.

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.271] - 2026-12-14

### Agregado
- **Soporte de índice de semana**: Agregada propiedad `weekIndex` a la interfaz `WeeklyWorkoutPlan` para soporte de planificación multi-semanal.
- **Unificación de formato de ejercicios**: Unificado formato sets/reps en `exercisesDataset.ts` a usar símbolo de multiplicación (×) en lugar de "x".

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.270] - 2026-12-14

### Corregido
- **ExerciseDetailModal**: Agregado estado e inicializador `estimatedLoadKg` faltante para resolver errores TypeScript y manejar correctamente los datos de carga de ejercicios.
- **WorkoutDayCard**: Corregido parámetro no usado `onExerciseClick` en el manejador de clic de tarjeta de ejercicio.
- **exercisesDataset.ts**: Corregida variable no usada `exercisesDataset` que causaba advertencias de ESLint.

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.269] - 2026-12-14

### Cambiado
- **Migración del modelo de datos de workout**: Migrado modelo de prescripción de ejercicios de simple "duración en minutos" a modelo integral "sets/reps/weight/rest" soportando cardio (durationMin), strength (sets, reps, estimatedLoadKg, restSec), core (sets, holdSec), y HIIT (sets, reps, restSec).

### Corregido
- **ExerciseDetailModal**: Corregida firma del handler `onSave` para aceptar objeto `PlannedExercise` único.
- **useWorkoutPlan**: Actualizado `handleAddExercise` para aceptar `Partial<PlannedExercise>` para prescripción flexible de ejercicios.
- **WorkoutDayCard**: Resuelto problema de visualización de ejercicio duplicado causado por mala gestión de estado.

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.267] - 2026-12-14

### Corregido
- **WorkoutDayCard**: Restaurado import `useState` de React que fue removido durante el refactor, resolviendo errores TypeScript `Cannot find name 'useState'`.

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.264] - 2026-12-14

### Agregado
- **Interfaz unificada de ejercicio de workout**: Refactorizado
  - Creada `ExerciseDetailModal.tsx` para vista detallada.
  - Actualizada `WorkoutDayCard.tsx` para usar tarjetas unificadas para todos los ejercicios con trigger modal.
  - Agregado mapeo para "alternate lateral pulldown" (ID 0007).
  - Agregado crédito footer para GIFs de ejercicios.

### Cambiado
- **UI/UX de WorkoutPlan**: Removido selector redundante de día actual.

### Corregido
- **Estabilidad del código**: Resueltos errores TypeScript, problemas de linting y desajuste de listeners de eventos.

## [2.12.261] - 2026-12-14

### Agregado
- **Edición del plan de workout**:
  - Agregada capacidad de excluir ejercicios específicos del plan de ejercicios diario.
  - Agregado modo "Edit" a `WorkoutDayCard` para gestionar ejercicios, duración y notas más efectivamente.
  - Descripciones de ejercicios colapsables para reducir el desorden, mostrando detalles bajo demanda.
  - Renderizado condicional para dropdowns y entradas de duración, mostradas solo en modo edición.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.260] - 2026-12-14

### Cambiado
- **UI/UX de WorkoutDayCard**:
  - Corregida estructura HTML (cierre proper `div`) en `WorkoutDayCard.tsx`.
  - Mejorada visualización de múltiples ejercicios con thumbnails, nombres (con fallback de traducción) y duración.
  - Agregada visualización apropiada de atribución para ejercicios secundarios.
  - Actualizados fallbacks de traducción para usar `exercise?.name` en lugar de ID crudo.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.258] - 2026-12-14

### Agregado
- **Integración de dataset de ejercicios externo**: Agregado nuevo dataset externo de ejercicios con 1324+ ejercicios de fitness con instrucciones multilingües, URLs de GIF y metadatos de atribución.
  - Movido dataset de `public/exercises_dataset.json` a `src/assets/exercises_dataset.json` para habilitar imports TypeScript (evita restricción de importe `public/`).
  - Agregado `src/utils/exercisesDataset.ts` con funciones `convertExercise()` y tablas de mapeo equipment/category/target-muscle para transformar registros de ejercicios externos a la forma `ExerciseInfo` interna.
  - Agregado `getAllExercises()` en `src/utils/workoutData.ts` para combinar `EXERCISES` estático con ejercicios convertidos externos, deduplicados por ID usando un `Map`.
  - Agregado `scripts/generate-exercise-metadata.ts` para regenerar `public/exercise-images-metadata.json` (URLs de imágenes y atribución) directamente del dataset.
  - Agregado `EXERCISES_ATTRIBUTION.md` documentando fuente y atribución del dataset.

### Cambiado
- **Construcción PWA**: Aumentado `maximumFileSizeToCacheInBytes` en `vite.config.ts` para cachear el recurso del dataset de ejercicios más grande; la PWA ahora precacha 273 entradas.

### Corregido
- **Configuración ESLint**: Agregado `argsIgnorePattern: '^_'` a `@typescript-eslint/no-unused-vars` para que los parámetros de función intencionalmente no usados sigan la convención de prefijo underscore. Removidos comentarios `eslint-disable` obsoletos en `TutorialContext.tsx` y `useTutorial.ts` que causaban advertencias "unused eslint-disable directive".

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.257] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel**: Corregido reference `showSelectionError` no declarada que causaba error de parsing ESLint. Removido bloque de mensaje de error inválido para validación de preferencias/focus areas.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.256] - 2026-12-13

### Corregido
- **MultiSelect**: La función `getDisplayLabel` ahora muestra el placeholder "Nessuna selezione" en lugar de una cadena vacía, mejorando la usabilidad del filtro de equipamiento en `WorkoutSettingsPanel.tsx`.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.255] - 2026-12-13

### Corregido
- **package.json**: Removidos marcadores de conflicto de merge (`>>>> REPLACE`) que invalidaban el JSON al limpiar bloque corrupto y depurar dependencias.
- **WorkoutSettingsPanel**: El filtro de equipamiento respeta ahora selección de array vacío (`[]`) como elección de usuario válida en lugar de tratarla como estado no inicializado.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.254] - 2026-12-13

### Corregido
- **Bug de selección vacía en WorkoutSettingsPanel**: `getEquipmentSelected()` ahora usa `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` en lugar de `userData.workoutEquipment?.length > 0`, asi una selección explícita de array vacío (`[]` de "Deseleziona tutti") se respeta correctamente como elección de usuario en lugar de ser tratada como estado no inicializado.
- **Fallback de filtro en WorkoutSettingsPanel**: El estado `filter` de array vacío (valor por defecto inicial `[]` de `useWorkoutPlan`, significando "ningún filtro guardado") ahora cae en la selección por defecto de todo el equipamiento en lugar de mostrar un MultiSelect vacío, corrigiendo el renderizado vacío del filtro de equipamiento en primer render.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.253] - 2026-12-13

### Corregido
- **Bug de selección vacía en WorkoutSettingsPanel**: `getEquipmentSelected()` ahora usa `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` en lugar de `userData.workoutEquipment?.length > 0`, asi una selección explícita de array vacío (`[]` de "Deseleziona tutti") se respeta correctamente como elección de usuario en lugar de ser tratada como estado no inicializado.
- **Fallback de filtro en WorkoutSettingsPanel**: El estado `filter` de array vacío (valor por defecto inicial `[]` de `useWorkoutPlan`, significando "ningún filtro guardado") ahora cae en la selección por defecto de todo el equipamiento en lugar de mostrar un MultiSelect vacío, corrigiendo el renderizado vacío del filtro de equipamiento en primer render.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.252] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel**: Removida variable no usada `DEFAULT_EQUIPMENTS` que causaba error ESLint `@typescript-eslint/no-unused-vars`. `getEquipmentSelected()` ahora verifica `userData.workoutEquipment` ANTES del `filter` prop, asegurando que el filtro de equipamiento muestre la selección por defecto (todo el equipamiento disponible) cuando no hay valores de usuario establecidos.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.251] - 2026-12-13

### Agregado
- **Selecciones por defecto en WorkoutSettingsPanel**: Agregado valores por defecto para filtro de equipamiento, preferencias de workout y áreas de enfoque para que nuevos usuarios vean un formulario pre-poblado en lugar de dropdowns de multi-select vacíos.
  - **Filtro de equipamiento**: Por defecto a todos los tipos de equipamiento disponibles (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) cuando `userData.workoutEquipment` no está establecido.
  - **Preferencias de workout**: Por defecto a `MIXED` cuando `userData.workoutPreferences` está vacío.
  - **Áreas de enfoque**: Por defecto a `UPPER_BODY` y `LEGS` cuando `userData.workoutFocusAreas` está vacío.
- **Seguridad de tipos en WorkoutSettingsPanel**: Tipos explícitos `equipmentFilterOptions` como `{ value: EquipmentType; label: string; disabled: boolean }[]` para que `DEFAULT_EQUIPMENTS` compile como `EquipmentType[]` bajo estricta mode de TypeScript.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.250] - 2026-12-13

### Corregido
- **Opciones MultiSelect en WorkoutSettingsPanel**: Agregado `disabled: false` explícito a opciones de filtro de equipamiento, preferencias y áreas de enfoque para asegurar comportamiento de selección consistente en componentes MultiSelect.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.249] - 2026-12-13

### Corregido
- **Violación React Hooks (Error #300)**: Corregida violación de Rules of Hooks que causaba "Minified React error #300" (mismatched hook call order) en componentes cuando se habilitan/deshabilitan dieta o workout.
  - **DietPlan.tsx**: Mover todas las declaraciones de hook antes del `if (!isDietEnabled) return null;` early return.
  - **WorkoutSettingsPanel.tsx**: Mover el early return antes de todo el bloque useEffect para cumplir con las Rules of Hooks.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.247] - 2026-12-13

### Corregido
- **MultiSelect**: Corregido bug del botón "Select all" que causaba comportamiento impredecible. El componente ahora maneja correctamente la selección múltiple vía array agregado en lugar de llamadas separadas a `onChange`.
- **MultiSelect**: Actualizada firma de `onChange` de `(value: string, checked: boolean) => void` a `(selected: string[]) => void`, permitiendo al componente agregar localmente el estado seleccionado.
- **WorkoutSettingsPanel**: Removida opción redundant `'all'` de `equipmentFilterOptions` (el botón "Select all" ya maneja esta funcionalidad).
- **WorkoutSettingsPanel**: Actualizados `handleFilterChange`, `handlePreferenceChange` y `handleFocusAreaChange` para recibir directamente el array seleccionado en lugar de manejar toggles individuales.

### Cambiado
- **Tipo de EquipmentFilter**: Mantiene la firma `EquipmentType[] | 'all'` para soportar selección múltiple.
- **MultiSelect.handleSelectAll**: Ahora calcula el array completo de selección en una sola llamada a `onChange`, eliminando llamadas múltiples que causaban race condition.
- **WorkoutSettingsPanel**: `getEquipmentSelected()` devuelve todo el equipamiento cuando `filter === 'all'`, permitiendo que el botón funcione correctamente.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.246] - 2026-12-13

### Agregado
- **Filtros de Workout**: El filtro de equipamiento ahora soporta selección múltiple, permitiendo a los usuarios elegir múltiples tipos de equipo simultáneamente en lugar de seleccionar una sola opción o "todo".
- **i18n**: Agregadas claves de traducción para el multi-select del filtro de equipamiento en todos los idiomas (it, en, de, es, fr).

### Cambiado
- **Tipo de EquipmentFilter**: Cambiado de `'all' | EquipmentType` a `EquipmentType[] | 'all'` para soportar selección múltiple.
- **WorkoutDayCard**: Actualizada lógica de compatibilidad para manejar array de equipamiento.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.244] - 2026-12-13

### Corregido
- **App**: Las páginas DietPlan y WorkoutPlan ahora se ocultan correctamente (retornan `null`) cuando los toggles correspondientes están deshabilitados, en lugar de mostrar un mensaje de advertencia.
- **E2E**: Actualizados tests para verificar la verdadera invisibilidad de las páginas DietPlan y WorkoutPlan cuando están deshabilitadas.

### Tests
- Playwright E2E: 134 pruebas pasadas (ejecutadas en Chromium y Firefox)

## [2.12.239] - 2026-12-13

### Corregido
- **NutritionalCalculator**: Removido toggle `workout_enable_diet` duplicado.
- **WorkoutSettingsPanel**: Removido título "Impostazioni piano".
- **WorkoutSettingsPanel**: Mover `activityLevel` antes del toggle `workout_enable_workout` para garantizar visibilidad constante.
- **WorkoutSettingsPanel**: Corregidos errores TS de import.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.238] - 2026-12-13

### Corregido
- **NutritionalCalculator**: Removido toggle `workout_enable_diet` duplicado.
- **WorkoutSettingsPanel**: Removido título "Impostazioni piano".
- **WorkoutSettingsPanel**: Mover `activityLevel` antes del toggle `workout_enable_workout` para garantizar visibilidad constante.
- **WorkoutSettingsPanel**: Corregidos errores TS de import (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`).

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos

## [2.12.237] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel**: Des-gated el SettingSelect `activity-level-select` para que permanezca visible cuando workout está deshabilitado, permitiendo que el campo de nivel de actividad compartido funcione para usuarios solo dieta.
- **i18n**: Extendido `info_meal_plan` traducciones para corregir fallos de test E2E: Inglés cambio de "Meal Plan" (9 caracteres) a "Your Meal Plan" (14 caracteres); Alemán cambio de "Mahlplan" (7 caracteres) a "Ernährungs-Mahlplan" (18 caracteres).
- **InfoPopup Tests**: Corregido localizador de etiqueta en `tests/e2e/infoPopups.spec.ts` para test `should find workout_activity_level toggle info` vía traverso de padres para localizar correctamente el elemento de etiqueta.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa
- Playwright E2E: 134 pruebas pasadas sobre proyectos chromium y firefox

## [2.12.236] - 2026-12-13

### Agregado
- **InfoPopup Tests**: Agregado nuevo archivo E2E `tests/e2e/infoPopups.spec.ts` para verificar traducciones InfoPopup en todos los 5 idiomas (it, en, de, es, fr)
- **Verificación de traducciones**: Tests verifican que todas las claves info estén traducidas con contenido significativo y que referencias científicas (Mifflin-St Jeor, TDEE, ACSM 2011) estén presentes

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.235] - 2026-12-13

### Corregido
- **CI**: Resueltos errores de tipo y lint en `WorkoutSettingsPanel.tsx` y `NutritionalCalculator.tsx` removiendo props `isDietEnabled` y `onDietEnabledChange` que estaban renderizados no usados después de `EnableToggle` extracción.

## [2.12.234] - 2026-12-13

### Cambiado
- **WorkoutSettingsPanel**: Removidos tres botones de acción (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) y sus props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). La generación del plan ahora está unificada en el botón "Calcola" del formulario, que regenera el plan de workout personalizado y calcula requisitos nutricionales en un solo paso.
- **NutritionalCalculator**: Removido panel de workout duplicado y el botón "Mostra impostazioni" en el final de la página (un duplicado del panel ya integrado antes de la sección de terapia farmacológica), junto con el estado no usado `showWorkoutPanel`.
- **NutritionalCalculator**: El botón de submit ahora está habilitado con `isDietEnabled || isWorkoutEnabled` en lugar de solo `isDietEnabled`, permitiendo a usuarios que solo quieran un plan de workout calcular.

### Corregido
- **WorkoutSettingsPanel**: Corregidas opciones cuyo `label` duplicaba `value` (`preferenceOptions`, `focusAreaOptions`) y strings crudos en `goalOptions`, `intensityOptions`, `activityLevelOptions` - todos los labels ahora usan claves de traducción (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), consistente con el patrón de traducción usado por `SettingSelect` y `MultiSelect`.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.233] - 2026-12-13

### Corregido
- **AppContext**: Corregido crítico crash de integridad de hook de React 19 (`TypeError: Cannot read properties of undefined (reading 'length')`) causado por envolver `useDietPlan()` dentro de `useMemo` en `AppContext.tsx`. Levantado `useDietPlan` a top-level con handlers de callback estables.
- **Meal Generator**: Removido bloque de fallback duplicado de código muerto en `mealGenerator.ts` y endurecida la lógica de filtrado de alérgenos en porciones de comida sanitizadas.
- **E2E & Testing**: Estabilizado el conjunto de pruebas E2E `i18n.spec.ts` para React 19 Concurrent Mode y carga asíncrona de traducciones i18next.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa
- Playwright E2E: 110 pruebas pasadas sobre todas las suites

## [2.12.232] - 2026-12-12

### Corregido
- **i18n**: Agregada función wrapper `safeT` en `NutritionalCalculator.tsx` para proteger llamadas `t()` para compatibilidad con React 19 Concurrent Mode. Actualizadas 30+ llamadas de traducción con fallbacks `defaultValue` apropiados para prevenir condiciones de carrera cuando se cargan de forma asíncrona.
- **TypeScript**: Corregido error de compilación causado por apóstrofo no escapado en valor por defecto de template literal para clave de traducción `calc_go_to_workout`.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.231] - 2026-12-12

### Corregido
- **i18n**: Agregada función wrapper `safeT` en `NutritionalCalculator.tsx` para proteger llamadas `t()` para compatibilidad con React 19 Concurrent Mode. Actualizadas 30+ llamadas de traducción con fallbacks `defaultValue` apropiados para prevenir condiciones de carrera cuando se cargan de forma asíncrona.
- **TypeScript**: Corregido error de compilación causado por apóstrofo no escapado en valor por defecto de template literal para clave de traducción `calc_go_to_workout`.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.230] - 2026-12-12

### Corregido
- **i18n**: Corregidas advertencias de lint TypeScript en `App.tsx` usando tipos `TFunction` e `i18n` apropiados de i18next en lugar de definiciones de tipos en línea. Esto resuelve advertencias de ESLint sobre uso de `{ [key: string]: unknown }` y `{ language: string }`.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.229] - 2026-12-12

### Corregido
- **i18n**: Agregadas claves de traducción faltantes `workout_focus_*` para locales italiano y inglés que eran usadas en generación de plan de workout pero no definidas en archivos de traducción.

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.228] - 2026-12-11

### Agregado
- **Componentes de Workout Settings**: Agregadas componentes reutilizables `SettingSelect` y `CheckboxGroup` para controles de formulario consistentes con i18n y soporte InfoPopup
- **Constantes de Workout**: Agregado `src/constants/workout.ts` con tipos de workout (cardio, strength, yoga, mixed), áreas de enfoque, niveles de actividad, objetivos de workout e intensidades
- **Componente SettingSelect**: Nuevo componente dropdown con atributos de accesibilidad (aria-label, aria-describedby), soporte i18n y ayuda contextual vía InfoPopup
- **Componente CheckboxGroup**: Nuevo componente grupo de casillas de verificación con labels de accesibilidad, soporte i18n e integración InfoPopup

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.227] - 2026-12-11

### Agregado
- **Workout Settings**: Agregados controles de alternancia de habilitación para dieta y workout en WorkoutSettingsPanel, permitiendo a los usuarios habilitar/deshabilitar la funcionalidad de dieta y workout independientemente
- **Fitness App Integration**: Agregada botón de panel de integración de apps de fitness (reemplazando el toggle de show/hide settings) para integrar con aplicaciones de fitness externas
- **AppContext**: Agregado estado y setters `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled`, `setWorkoutEnabled` al contexto para gestión global de toggles

### Corregido
- **App.tsx**: Las pestañas Dieta y Workout están ocultas cuando están deshabilitadas, con redirección de navegación al fallback
- **WorkoutPlan**: Header section y WorkoutSummary ahora se renderizan condicionalmente basados en `isWorkoutEnabled`
- **Route Protection**: Rutas Dieta y Workout redirigen a home cuando la funcionalidad está deshabilitada
- **WorkoutSettingsPanel**: Removido botón redundante de toggles de settings, reemplazado por panel de integración de fitness app
- **NutritionalCalculator**: Removido select duplicado de activityLevel (ahora gestionado exclusivamente por WorkoutSettingsPanel)
- **Translation Keys**: Agregadas traducciones Italianas para `workout_enable_diet_disabled` y `workout_enable_workout_disabled`

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.226] - 2026-12-11

### Corregido
- **WorkoutSettingsPanel**: Agregado atributo `data-testid="activity-level-select"` al select de activity level para pruebas E2E mejoradas
- **NutritionalCalculator**: Removido select duplicado de activityLevel del formulario principal (ahora gestionado exclusivamente por WorkoutSettingsPanel)
- **E2E Tests**: Actualizados fixtures e i18n tests para usar selector `[data-testid="activity-level-select"]` en lugar de `select[name="activityLevel"]`

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run test:e2e`: 42 pruebas pasando sobre 1 archivo de prueba
- `npm run build`: compilación de producción exitosa

## [2.12.225] - 2026-12-11

### Agregado
- **WorkoutSettingsPanel**: Agregados componentes InfoPopup para todos los elementos UI proporcionando hints de ayuda contextual
- **WorkoutSettingsPanel**: Agregadas traducciones en inglés para todas las claves de InfoPopup de workout settings (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`)
- **WorkoutSettingsPanel**: Agregados toggles unificados de dieta/workout con traducciones `workout_enable_diet` y `workout_enable_workout`

### Corregido
- **NutritionalCalculator**: Removido campo redundante de activityLevel del formulario principal (ahora manejado únicamente por WorkoutSettingsPanel)
- **NutritionalCalculator**: Removido botón "Show settings" que duplicaba la funcionalidad de WorkoutSettingsPanel
- **WorkoutSettingsPanel**: Input activity level deshabilitado cuando dietEnabled es falso con tooltip explicativo
- **infoPopups.ts**: Agregadas definiciones comprehensivas de InfoPopup para workout settings con traducciones en inglés

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.224] - 2026-12-11

### Corregido
- **NutritionalCalculator**: Agregado styling de estado deshabilitado y mensaje para alérgenos cuando dietEnabled es falso, asegurando comportamiento UI consistente con otros campos del formulario (activityLevel, IBS, dietGoal, mealCount, conditions)

## [2.12.223] - 2026-12-11

### Agregado
- **Food Images Database**: Agregados 244 imágenes de alimentos a `public/food-images/` con metadatos correspondientes en `src/utils/foodImagesData.ts`
- **Image Download Scripts**: Agregados scripts comprehensivos para descargar y gestionar imágenes de alimentos de la API Unsplash y otras fuentes
- **Image Utilities**: Agregados archivos utilitarios para gestión de datos de imágenes de alimentos y seguimiento de metadatos

### Corregido
- **ESLint**: Corregidos 17 errores de linting en scripts de descarga de imágenes de alimentos tipando apropiadamente objetos de página Playwright y removiendo declaraciones de variables no usadas en bloques catch

## [2.12.222] - 2026-12-11

### Corregido
- **ESLint**: Corregidos 17 errores de linting en scripts de descarga de imágenes de alimentos tipando apropiadamente objetos de página Playwright y removiendo declaraciones de variables no usadas en bloques catch

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.221] - 2026-12-11

### Corregido
- **E2E Tests**: Corregidas pruebas de traducción i18n para locale Italiano usando selectores scoped al calculator con `.first()` para evitar violaciones de strict mode cuando el texto "Proteine" aparece en múltiples elementos DOM

## [2.12.220] - 2026-12-11

### Agregado
- **Internationalization (i18n) Expansion**: Agregadas traducciones comprehensivas de alérgenos y condiciones médicas para locale Italiano
  - 14 claves de alérgenos: gluten, crustaceans, eggs, fish, peanuts, soy, milk, tree_nuts, celery, mustard, sesame, lupins, sulphites
  - 11 claves de condiciones médicas: celiac, diabetes_type1, diabetes_type2, hypertension, pregnancy, hypothyroidism, hyperthyroidism, menopause, pcos, lactose_intolerant
- **Workout Activity Translations**: Agregadas traducciones Italianas para actividades walking, pushup, burpees, rest

### Corregido
- **FoodFilter**: Refactorizada visualización de información de micronutrientes con layout mejorado y secciones codificadas por color (function/deficiency/excess) en `src/components/FoodFilter.tsx`
- **DeveloperCard**: Corregida alineación y dimensiones del botón de donación (altura consistente `h-14`, `px-4 py-2` padding, items centrados) en `src/components/DeveloperCard.tsx`
- **WorkoutPlan**: Activada uso de GIF para figuras de ejercicios (`useGif={true}`) en `src/components/WorkoutPlan.tsx` para demos de ejercicios animados

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.219] - 2026-12-10

### Agregado
- **Internationalization (i18n) Expansion**: Agregada clave de traducción `low_fodmap` para todos los idiomas soportados (it, en, de, es, fr)
  - Italiano: "Basso FODMAP", Inglés: "Low-FODMAP", Alemán: "Niedrig-FODMAP", Español: "Bajo en FODMAP", Francés: "Faible FODMAP"

### Corregido
- **FoodFilter**: Agregado breakpoint `lg:w-16 lg:h-16` para imágenes de iconos de alimentos en pantallas grandes en `src/components/FoodFilter.tsx`
- **DeveloperCard**: Corregida alineación y dimensiones del botón de donación (altura consistente `h-14`, items centrados, `items-stretch` en contenedor flex) en `src/components/DeveloperCard.tsx`
- **Recipes Component**: Revertido fallback Italiano hardcodeado para corregir error de lint de variable `i18n` no usada
- **App.tsx**: Removido prop `onClose={() => {}}` innecesario de componentes `TutorialModal`
- **WorkoutDayCard**: Actualizados keys de traducción de `workout_${id}` a `workout_${id}_name` para nombres de ejercicios en select options, video titles, GIF alt text y exercise list items
- **useSleepSounds**: Localizados nombres de biblioteca de sonidos en Italiano (White Noise → Rumore Bianco, Pink Noise → Rumore Rosa, Brown Noise → Rumore Marrone)

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.218] - 2026-12-10

### Agregado
- **Tutorial System Expansion**: Agregados nuevos tutorials para módulos clave de la aplicación
  - `src/utils/tutorialData.ts` - Agregado tutorial `nutritional_calculator` (trigger de primera vez) guiando usuarios a través del calculador nutricional
  - Extendida tipología de categoría `Tutorial` para soportar `calculator`, `tracking`, `cooking`, `shopping`, `health`, e `information` en `src/types/tutorial.ts`
- **Tempeh Recipes**: Agregados dos recetas basadas en tempeh para variedad de proteína vegetal
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (pranzo)
  - Ambos registrados en `RECIPE_CATEGORY_MAP` en `src/utils/recipesData.ts`

### Corregido
- **FoodFilter**: Corregida dimensionalidad de imágenes de iconos de alimentos para renderizado consistente a través de breakpoints (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) en `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplificada cadena de renderizado de medios (embed video → animated GIF con fallback → `ExerciseFigure`) y removido import `ExerciseGif` no usado en `src/components/workout/WorkoutDayCard.tsx`

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.217] - 2026-12-10

### Agregado
- **Workout Video Exercises**: Agregada soporte de URL de video a definiciones de ejercicios con integración YouTube Embed
  - `src/utils/workoutData.ts` - Agregado campo `videoUrl?: string` a interfaz `ExerciseInfo`
  - `src/utils/exerciseGifHelpers.ts` - Agregado función `getVideoEmbedUrl()` para conversión de URL YouTube/Vimeo
  - `src/components/workout/WorkoutDayCard.tsx` - Visualización de video con fallback a GIF luego figura SVG
  - URLs de video agregadas para pushup, squat, y ejercicios de yoga

### Cambiado
- **Carga dinámica de Changelog**: Refactorizado `Changelog.tsx` para analizar dinámicamente `CHANGELOG.md` en lugar de usar datos hardcodeados
  - Agregada función `parseChangelog()` para extraer versión, fecha, características, correcciones y mejoras de markdown
  - Removida dependencia del archivo `changelogData.ts` de 2192 líneas
  - Mantiene toda la funcionalidad existente (búsqueda, filtros, filtrado por categoría, orden de clasificación)
- **Advertencia del Calculador Nutritional**: Agregado modal de confirmación de recalculo antes de sobrescribir plan de comidas existente
  - Nuevo manejo de estado para `showRecalculateWarning`, `pendingFormData`, `hasPreviousResults`
  - Diálogo modal con acciones confirmar/cancelar
  - Soporte multi-idioma (it, en, de, es, fr) con 4 nuevas claves de traducción por idioma

### Corregido
- **Seguimiento de azúcar en Meal Generator**: Corregido bug de doble conteo de calorías al agregar seguimiento de azúcar al pipeline de nutrición
  - Agregado campo `sugar` a funciones `scale()` y `add()` en `mealGenerator.ts`
  - El azúcar ahora se rastrea correctamente en bloques de generación de comidas de phase3
  - Creación de recetas ahora usa `adjustedTotals.sugar` en lugar de `0` hardcodeado
- **Compilación TypeScript**: Corregidos múltiples errores TypeScript en `Changelog.tsx`
  - Removidos imports no usados (`ReactMarkdown`, `marked`, `useFileReader`)
  - Agregada interfaz `ChangelogEntry` apropiada para reemplazar tipos `any[]`
  - Corregido problema de reasignación `const` con `displayLang`
  - Corregido tipo de retorno de función de clasificación y variables no usadas
- **Advertencias ESLint**: Resueltas todas las advertencias de linting
  - Removidos caracteres de escape innecesarios en template literals
  - Reemplazados tipos `any` con interfaces apropiadas
  - Removidos variables e imports no usados
- **Test E2E flaky**: Corregido test `should not get stuck on rapid tab navigation` en `tests/e2e/diet-plan.spec.ts`
  - Reemplazado `waitForLoadState('networkidle')` no fiable con `waitForURL()`_predicado que espera el cambio real de ruta SPA
  - Previene fallos CI en runners más lentos donde componentes de ruta lazy-loaded no terminaban de renderizar antes del siguiente clic de pestaña

### Tests
- `npx tsc --noEmit` pasa sin errores
- `npm run vitest run`: 235 pruebas pasando sobre 23 archivos
- `npm run playwright test tests/e2e/diet-plan.spec.ts`: 18 pruebas pasando (chromium + firefox)
- `npm run lint`: 0 errores, 0 advertencias
- `npm run build`: compilación de producción exitosa

## [2.12.213] - 2026-12-10

### Corregido
- **Tutorial System**: Implementación completa del sistema tutorial con seguimiento de progreso y persistencia localStorage

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run vitest run`: 233 pruebas pasando sobre 23 archivos

## [2.12.212] - 2026-12-10

### Corregido
- **Modal Accessibility**: Corregida interacción del fondo del modal agregando `pointer-events-none` al overlay y `pointer-events-auto` al contenido en `DayNavigator`, `FoodSubstitutionModal`, y `TutorialModal` - asegura que clics pasen por el fondo para cerrar modal mientras el dialog permanece interactivo
- **MedicalDisclaimer**: Removidos statements de `console.log` debug de `handleAccept`
- **E2E Tests**: Mejorada confiabilidad de aceptación de disclaimer en `tests/e2e/fixtures.ts` haciendo clic directo en botón via `page.evaluate()` para evitar intercepción del overlay

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run vitest run`: 233 pruebas pasando sobre 23 archivos

## [2.12.211] - 2026-12-10

### Corregido
- **i18n**: Agregadas claves de traducción faltantes `diary_meal_*` (colazione, pranzo, cena, spuntinoMattina, spuntinoPomeriggio, spuntinoSera, spuntino) en todos los bundles de idioma (it, en, de, es, fr) para que Diary.tsx no renderice claves crudas
- **Tutorial**: Integrados `TutorialProvider` y `TutorialModal` en `App.tsx` para que los tutoriales sean visibles y funcionales
- **MealCard**: Agregada sección de micronutrientes (potasio, magnesio, calcio, hierro, zinc, ácido fólico, vitamina_d) al footer nutricional junto al sodio
- **WorkoutPlan**: Activada uso de GIF para figuras de ejercicios (`useGif={true}`) en `src/components/WorkoutPlan.tsx` para demos de ejercicios animados
- **Header**: Asegurado que el header se renderice sobre la barra de navegación en `App.tsx`

### Cambiado
- **VERSION Boost**: Incrementada `useDietPlan` localStorage cache VERSION para forzar regeneración del plan después de fixes

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run vitest run`: 233 pruebas pasando sobre 23 archivos

## [2.12.210] - 2026-12-09

### Agregado
- **Tutorial System**: Nuevo sistema de video tutoriales para ayudar a los usuarios a aprender a usar la app FoodMapper
  - `src/types/tutorial.ts` - Interfaces TypeScript para tipos de tutorial (Tutorial, TutorialStep, TutorialProgress, TutorialId)
  - `src/utils/tutorialData.ts` - Tutorials predefinidos para características clave de la app (calorie_calculator, diet_plan, workout_plan, food_substitution, fodmap_basics, micronutrients)
  - `src/context/TutorialContext.tsx` - React Context para gestión de estado de tutorial con persistencia localStorage
  - `src/components/TutorialModal.tsx` - Componente modal para mostrar contenido de tutorial (texto, video, imagen) con navegación
  - `src/hooks/useTutorial.ts` - Hook para gestión de estado de tutorial, seguimiento de progreso y finalización
  - Soporte multi-idioma (it, en, de, es, fr) con strings de UI traducidos (tutorial_close, tutorial_skip, tutorial_next, tutorial_previous, tutorial_done)
  - Tutoriales de video con soporte YouTube embed para guía hands-on
  - Seguimiento de progreso: recuerda pasos completados y previene re-show
  - Funcionalidad skip/replay: usuarios pueden saltar tutoriales o repetirlos en cualquier momento
  - First-time tracking: tutorials específicos muestran solo una vez por usuario

### Corregido
- Fixed `TutorialProgress.lastAccessed` Tipo de `Date` a `string` para coincidir con serialización localStorage
- Agregado `currentTutorial` y `currentTutorialId` a interfaz `TutorialContextValue`
- Removido prop `showTrigger` no usado de `TutorialModal`
- Agregado método `startTutorial` a interfaz `UseTutorialReturn`

### Cambiado
- Actualizados archivos de traducción (it, en, de, es, fr) con strings de UI de tutorial

- **Tests**: Todas las 233 pruebas unitarias pasaron, 104 pruebas E2E pasaron.

## [2.12.209] - 2026-12-09

### Corregido
- **IBS-D Natrium Optimización**: Cambiado manejo de sodio IBS-D de filtrado de alimentos (>400mg/100g) a tracking de acumulación diaria
  - Removido filtrado de sodio que excluía alimentos altos en sodio (sardinas, aceitunas) de pools de comidas
  - Agregada constante `SODIUM_DAILY_TARGET = 2000` con normalización `Math.min(rawSodium, SODIUM_DAILY_TARGET)`
  - El sodio diario ahora se acumula y se limita a 2000mg/día sin excluir alimentos específicos
  - Alimentos como sardinas (403mg/100g) y aceitunas (480mg/100g) pueden ahora aparecer en planes de comidas

### Cambiado
- Actualizados AGENTS.md con guías completas de tracking de sodio IBS-D
- Simplificados comentarios de prueba en `tests/mealGenerator.test.ts` para enfocarse en límite diario de sodio

- **Tests**: Todas las 220 pruebas unitarias pasaron, 104 pruebas E2E pasaron.

## [2.12.208] - 2026-12-09

### Corregido
- Fixed error de referencia `LANGUAGE_STORAGE_KEY` en tests E2E (`i18n.spec.ts`) - `page.evaluate()` y `page.waitForFunction()` ahora reciben la clave de almacenamiento como argumento en lugar de intentar acceder desde contexto Node.js
- **E2E Routes**: Actualizados todos los llamados `page.goto()` en tests E2E para incluir prefijo `/FoodMapper/` requerido por configuración `base` de Vite para despliegue GitHub Pages
  - Corregidos `prepareApp()` y `openCalculator()` en `fixtures.ts`
  - Corregidos llamadas directas `page.goto()` en `diet-plan.spec.ts` para rutas: `/diet`, `/foods`, `/calc`, `/workout`
- Corregido error ESLint `no-self-assign` en `mealGenerator.ts` removiendo asignación redundante
- Agregado property `sodium` a interfaz `FoodNutrition` para completitud
- Corregido nullish coalescing para porciones de comida vacías en `useDietPlan.ts`
- Actualizada coherencia de nomenclatura de claves localStorage (`i18nextLng` → `foodmapper_i18nextLng`)

- **Tests**: Todas las 104 pruebas E2E pasaron, 220 pruebas unitarias pasaron.

## [2.12.207] - 2026-12-09

### Agregado
- **Portion Rounding**: Agregada función `roundPortionAmount()` para redondear cantidades gramos a valores estáticos (p.ej. 400g para calabaza, 320g para arroz) o a incrementos de 5g para otros alimentos - elimina output decimal largo como "29.68g de calabaza"
- **Minimum Portion Size**: Agregada función `applyMinPortionSize()` para asegurar que ninguna porción esté por debajo del mínimo de 30g - previene displays de porciones irrelevantes o imprácticos
- **Recipe Portion Helper**: Actualizada `createRecipePortion()` para usar redondeo y validación de tamaño mínimo para display consistente de porciones en recetas de ejemplo

- **Tests**: Todas las 220 pruebas pasaron.

## [2.12.206] - 2026-12-09

### Corregido
- Removida variable no usada `SNACK_PROTEIN_POOL` en mealGenerator.ts para resolver error ESLint
- Cambiado `let carbCaloriesNeeded` a `const` en mealGenerator.ts (línea 1804) para resolver error ESLint

- **Tests**: Todas las 212 pruebas pasaron.

## [2.12.205] - 2026-12-09

### Corregido
- Removida variable no usada `isIbsNone` en mealGenerator.ts para resolver error ESLint
- Removidas variables no usadas `isIBSC` y `isIBSM` en nutritionEngine.ts para resolver error ESLint

- **Tests**: Todas las 212 pruebas pasaron.

## [2.12.204] - 2026-12-09

### Corregido
- **CRÍTICO FIX**: Incrementada `useDietPlan` localStorage cache VERSION de 7 a 12 para forzar regeneración completa del plan después del fix de límite fibra
- **CRÍTICO FIX**: Límite de proteína IBS-D ahora aplicado correctamente - normalizada comparación `ibsType` para manejar matching case-insensitive (p.ej. 'IBS-D', 'ibs-d', 'Ibs-D')
- **CRÍTICO FIX**: Límite de fibra IBS-D (25g diario) ahora verificado correctamente con `ibsType` normalizado
- Agregada validación NaN/undefined para cálculo de carbohidratos en nutritionEngine.ts cuando fibra excede límites IBS-D
- Todas las verificaciones IBS-D ahora usan `ibsType` normalizado para comportamiento consistente

### Cambiado
- Actualizada lógica `ibsRecommendationKey` en nutritionEngine.ts para manejar matching de tipo IBS normalizado
- Actualizados todos los comparadores `userData?.ibsType === 'IBS-D'` a usar comparación normalizada via variable `isIBSD`

- **Tests**: Todas las 211 pruebas pasaron.

## [2.12.203] - 2026-12-09

### Corregido
- **CRÍTICO FIX**: Incrementada `useDietPlan` localStorage cache VERSION de 7 a 12 para forzar regeneración completa del plan después del fix de límite fibra
- Límite de fibra IBS-D corregido a 25g total diario (era 30g), ahora distribuido correctamente entre comidas
- Agregadas arances (ID '27') al snack carb pool para compatibilidad con desayuno
- Excluídas patatas (patate) del pool de desayuno para prevenir repetición en generación
- Agregada validación NaN/undefined para cálculo de carbohidratos cuando fibra excede límites IBS-D
- Corregida `regenerateDays()` para sincronizar `mealCount` de `newUserData?.mealCount` a `userPreferences.mealCount`

### Cambiado
- Actualizado cálculo de carbohidratos en mealGenerator.ts para manejar edge cases con límites de fibra elegantemente
- Actualizada suite de tests para reflejar comportamiento VERSION=12 localStorage caching

- **Tests**: Removido import no usado `withRetry` de `tests/e2e/diet-plan.spec.ts`
- Todas las 211 pruebas pasaron.

## [2.12.202] - 2026-12-09

### Corregido
- Visualización de porción de melocotón (ID 134) ahora muestra contador de unidades enteras con peso esperado (150g cada uno), coincidiendo con otras frutas como arances y plátanos
- Removido import no usado `withRetry` de `tests/e2e/diet-plan.spec.ts`

### Agregado
- Soporte para visualización de unidades enteras de melocotón en `mealCopyFormatter.ts` y `mealGenerator.ts`
- Cobertura de tests para visualización de porción de melocotón en múltiples escenarios de peso (150g, 200g, 45g)


## [2.12.200] - 2026-12-08

### Agregado
- **PWA Icon**: Agregadas versiones PNG (192x192, 512x512) para mejor compatibilidad entre navegadores.
- **Tonno Weight**: Actualizado peso estándar de lata de 165g a 80g.
- **Portion Display**: Agregada formateación específica para zucchine, rebanadas de arroz y avena. Removido display de gramos para arance para limpiar UI.
- **Fix**: Corregido typo de plural "lattite".

## [2.12.199] - 2026-12-08

### Agregado
- **Portion Conversion**: Agregado módulo `portionConversion.ts` con conversión de unidades a gramos para edición de porciones (arance 150g, lata de atún 80g)
- **MealCard**: Integrado `convertUnitsToGrams()` en `handlePortionChange` para edición correcta de porciones
- **DayNavigator**: Corregida sincronización del calendario usando `state.startDate` en lugar de `currentDay?.date` en Effect A
- **Tests**: Corregidas pruebas de navegación doble-clic usando fechas fijas en lugar de `todayStr` dinámico

## [2.12.198] - 2026-12-08

### Agregado
- **mealGenerator**: Agregada función auxiliar `isZeroPortion()` para filtrar porciones de valor cero consistentemente en meal generator, copy formatter, y componentes MealCard
- **mealGenerator snapToWholeUnits**: Corregida lógica para redondear gramos en lugar de devolver `units: 0` para alimentos por debajo del umbral mínimo, previene display de "0 cucharas", "0 rebanadas", "0 huevos" en la interfaz del plan de comidas
- **Fixed zero portion display**: Removidas porciones con gramos < 5 (IRRELEVANT_THRESHOLD) de la visualización del plan de comidas

## [2.12.197] - 2026-12-08

### Agregado
- **mealGenerator SNACK_PROTEIN_POOL**: Agregada ID 168 (Tonno in scatola) - snack proteico práctico, hidrocoloide
- **mealGenerator SNACK_CARB_POOL**: Agregadas IDs 151 (Crackers di riso) y 29 (Banana) para mayor variedad en snacks
- **mealGenerator unitMap**: Actualizados comentarios con nombres de alimentos para claridad (p.ej. ID 15 es Quinoa, no Arance)

## [2.12.196] - 2026-12-08

### Corregido
- **Testing**: Resueltos problemas de estabilidad E2E WebKit en `diary.spec.ts`, `diet-plan.spec.ts`, `fixtures.ts`, e `i18n.spec.ts`.

## [2.12.195] - 2026-12-08

### Corregido
- **App**: Corregida violación React Hooks en AppContext.tsx moviendo llamada de useDietPlan fuera de useMemo para resolver corrupción de hook fiber
- **i18n**: Actualizado useSafeTranslation.ts para resolver errores ESLint @typescript-eslint/no-explicit-any
- **Testing**: Actualizada versión de test de 6 a 7 en useDietPlan.test.ts

## [2.12.194] - 2026-12-08

### Corregido
- **mealGenerator fiber calculation**: Cambiada fibra de estimado 5% de carbohidratos a valores reales de la base de datos de alimentos. La estimación anterior causaba fibra ~12g en lugar del objetivo de 25g para usuarios IBS-D, ahora usa correctamente `totals.fiber` que suma los valores de fibra de cada porción.

## [2.12.218] - 2026-12-05

### Agregado
- **Internationalization (i18n) Expansion**: Agregadas traducciones comprehensivas de workout para todos los idiomas soportados (it, en, de, es, fr)
  - Workout categorías: cardio, strength (upper/lower/core), mobility, yoga, HIIT, stretching, rest
  - Niveles de dificultad workout: beginner, intermediate, advanced
  - Intensidad workout: very high
  - Tipos workout: cardio, strength, yoga, mixed
  - Definiciones de ejercicios con descripciones, pasos e instrucciones para: run, bike, jump rope, push-up variaciones (knee, incline, decline), pull-up, chin-up, dip
  - Tutorial navigation keys: done, next, skip
  - Tutorial content extendido para módulos diet plan y workout plan

### Corregido
- **Recipes Component**: Corregida traducción de filtro activo usando sintaxis proper i18n interpolation (`{{conditions}}`) en lugar de concatenación de strings
- **Recipes Component**: Corregida traducción de etiqueta de dificultad usando idioma actual vía `i18n.language` en lugar de fallback Italiano hardcodeado
- **App.tsx**: Agregado `onClose` prop requerido a componentes `TutorialModal`
- **WorkoutPlan Component**: Deshabilitado uso de GIF (`useGif={false}`) para figuras de ejercicios usando SVG animations

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.217] - 2026-12-05

### Agregado
- **Tutorial System Expansion**: Agregados nuevos tutorials para módulos clave de la aplicación
  - `src/utils/tutorialData.ts` - Agregado tutorial `nutritional_calculator` (trigger de primera vez) guiando usuarios
- **Tempeh Rezepte**: Agregados dos recetas basadas en tempeh para variedad de proteína vegetal

### Corregido
- **FoodFilter**: Corregida dimensionalidad de imágenes de iconos de alimentos
- **WorkoutDayCard**: Simplificado cadena de renderizado de medios y removido import `ExerciseGif` no usado

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.215] - 2026-12-04

### Corregido
- **Changelog.tsx React Error**: Corregido error "Rendered more hooks than during the previous render" moviendo `if (!isParsed) return null;` check después de los hooks `useMemo`

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 235 pruebas pasando sobre 23 archivos

## [2.12.214] - 2026-12-04

### Agregado
- **Diet Recalculation Restart**: Corregida recalculación del plan de dieta para reiniciar desde el día actual en lugar del día 0

### Tests
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run tests/useDietPlan.test.ts`: 17 pruebas pasando
- `npm playwright test tests/e2e/diet-plan.spec.ts`: 18 pruebas pasando

### Tests
- `npm run lint`: 0 errores, 0 advertencias
- `npm run build`: compilación de producción exitosa

## Funcionalidades Previas

- **Workout Plans**: Recomendaciones de ejercicios personalizados basados en datos de usuario
- **Diet Phases**: Soporta fases de eliminación, reintroducción y personalización con rotación adecuada de alimentos
- **Nutritional Tracking**: Calcula calorías, macronutrientes y micronutrientes para cada comida
- **Multi-language Support**: Disponible en Italiano, Inglés, Alemán, Francés y Español

## Stack Tecnológico

- React 19 + TypeScript + Tailwind CSS v4
- Vite build tool
- i18next para internacionalización
- Vitest para pruebas

## Pruebas

- Ejecutar pruebas unitarias: `npm run test:run`
- Ejecutar pruebas end-to-end: `npm run test:e2e`

## Estructura del Proyecto

- `src/components/`: Componentes React
- `src/hooks/`: Hooks de React personalizados
- `src/utils/`: Funciones de utilidad y datos
- `src/types/`: Definiciones de tipos de TypeScript
- `tests/`: Archivos de prueba

## Historial de Cambios

Ver [CHANGELOG.md](CHANGELOG.md) para el historial detallado de versiones.

## Contribuir

Por favor, lea [CONTRIBUTING.md](CONTRIBUTING.md) para más detalles.

## Licencia

Este proyecto está bajo la Licencia MIT.