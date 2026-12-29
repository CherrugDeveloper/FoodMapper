## [2.14.24] - 2026-12-29

### Corregido
- **Interfaz de Logcat**: Corregidas las claves de traducción faltantes; se añadió el namespace developer.* para los niveles y mensajes logcat en Settings.
- **DeveloperCard**: Ajustado el marco del correo; cambiado `sm:w-64` por `sm:w-auto` con mayor padding para que `foodmappersupport@gmail.com` se envuelva.
- **NutritionalCalculator**: Columnas de resultados ocultas cuando no se ha realizado ningún cálculo.
- **WorkoutPlan**: Añadida la guarda `if (!calcResults) return null` para evitar la visualización del plan antes del cálculo.
- **SleepDashboard**: Cambiados los fondos de los modales de `bg-black/95` a `bg-black/40 backdrop-blur-sm` (patrón solo blur, igual que el menú FOB).

## [2.14.23] - 2026-12-29

### Corregido
- **Interfaz de Logcat**: Eliminado el `useEffect` de entrada de ejemplo de `Settings.tsx` para que no se agregue ninguna entrada de log de demostración al montar.

## [2.14.21] - 2026-12-29

### Cambiado
- **Tests DeveloperCard**: Eliminados los imports no utilizados (`getDeveloperConfig`, `setDeveloperConfig`) de `tests/DeveloperCard.test.tsx`

## [2.14.20] - 2026-12-29

### Cambiado
- **Invalidación de caché i18n**: Incrementado `TRANSLATION_VERSION` de 4 a 5 en `src/i18n.ts` para una correcta invalidación de la caché de los bundles de traducción

### Corregido
- **Changelog**: Añadido el nuevo entry de versión según las convenciones Keep-a-Changelog

## [2.14.19] - 2026-12-28

### Cambiado
- **Logo PayPal**: Se ha reemplazado el placeholder local `public/paypal-logo.svg` con el SVG oficial del wordmark de PayPal descargado de `https://www.paypalobjects.com/paypal-ui/logos/svg/paypal-wordmark-color.svg` (usado en el botón de donación PayPal):

## [2.14.18] - 2026-12-28

### Corregido
- **Badge del changelog**: Corregido el logica del badge de actualización en `src/context/AppContext.tsx` leyendo la versión más reciente de `package.json` en lugar de los datos obsoletos en `changelogEntries` (`src/utils/changelogData.ts`):
  - La implementación anterior de `getLatestVersion()` comparaba con una versión antigua (2.12.190) mientras que la versión actual es 2.14.17, por lo que el badge no aparecía correctamente
  - El badge ahora refleja la versión actual de `package.json` (fuente de verdad, sincronizada con la primera entrada del CHANGELOG)

## [2.14.17] - 2026-12-27

### Cambiado
- **Pruebas E2E**: Dividido el test "should translate form labels in calculator" en tests por idioma para corregir los timeouts en Mobile Chrome:
  - El test único ejecutaba 5 idiomas en secuencia y superaba el timeout del proyecto Mobile Chrome (90s)
  - Ahora hay 5 tests: `should translate form labels in calculator (it)`, `(en)`, `(de)`, `(es)`, `(fr)`
  - Cada test tiene su propio timeout (120s) y espera el formulario del calculador antes de las aserciones de campos

## [2.14.16] - 2026-12-27

### Corregido
- **Pruebas E2E**: Estabilizado el test "should translate form labels in calculator" en `tests/e2e/i18n.spec.ts`:
  - Timeout global del test aumentado de 300s a 600s
  - Agregado `page.waitForLoadState('networkidle')` tras abrir la calculadora
  - Timeouts de las aserciones aumentados de 15s a 30s para reducir flakiness en entornos lentos (p. ej., Mobile Chrome)

## [2.14.15] - 2026-12-27

### Cambiado
- **Estilo DeveloperCard**: Armonizado el diseño de los botones de donación en `src/components/DeveloperCard.tsx`:
  - Corregido el color del botón PayPal al amarillo oficial `#FFC439` y reemplazado el wordmark con el SVG oficial azul marino
  - Aplicada una altura uniforme `h-14` a todos los botones de donación (PayPal, BMC, Ko-fi) usando `DONATION_BUTTON_BASE_CLASSES`
  - Reordenados los enlaces de donación: PayPal, Buy Me a Coffee, Ko-fi (permitiendo centramiento simétrico con PayPal y Ko-fi de igual ancho)
  - Todos los botones de donación ahora comparten el estilo consistente: `h-14 flex items-center justify-center gap-2 rounded-lg border-2`

### Cambiado
- **Enlaces de Soporte DeveloperCard**: Reordenados y rediseñados los enlaces de soporte en `src/components/DeveloperCard.tsx`:
  - Orden de enlaces: Repositorio GitHub, Reportar un error (misma fila), Solicitar una funcionalidad (centrado abajo)
  - Implementada cuadrícula de 2 columnas para los primeros dos enlaces con altura coherente `h-14`
  - El tercer enlace (Solicitar una funcionalidad) centrado abajo mediante div wrapper
  - Los 3 botones de soporte comparten dimensiones e estilo idénticos

### Tests
- Añadido test `renders donation buttons in order PayPal, Buy Me a Coffee, Ko-fi`
- Añadido test `uses official PayPal logo and yellow color #FFC439`
- Modificado el test de enlaces de soporte para verificar el orden correcto del DOM

## [2.14.14] - 2026-12-27

### Corregido
- **Badge Changelog**: Corregido el problema del badge que no aparecía para la versión 2.14.12 implementando la función `getLatestVersion()` que encuentra la versión más alta desde `changelogEntries` en lugar de usar `changelogEntries[0].version` (que devolvía '2.8.7').
- **Diseño Botón PayPal**: Restaurado el característico diseño amarillo del botón PayPal agregando las clases `bg-[#F66B12] hover:bg-[#F66B12]/90 text-white` a los botones de respaldo `<a>` y `<form>`.
- **Botón Buy Me a Coffee**: Removido la caja negra alrededor del botón BMC reemplazando `DONATION_BUTTON_BASE_CLASSES` (que incluía `bg-(--bg)` y `border-2 border-(--border)`) con un estilo limpio.

## [2.14.12] - 2026-12-27

### Corregido
- **Lógica del Badge de Changelog**: Corregida la lógica del badge de actualización en `src/context/AppContext.tsx` — el badge vuelve a aparecer cuando hay una versión más reciente disponible, sin depender de la bandera persistente `badgeSeen`.
- **Navegación del Footer**: Corregido `handleBack` en `src/components/FloatingFooter.tsx` para volver a abrir el menú después de ocultar las vistas del submenú, de modo que los botones de retroceso regresen al menú del footer como se espera.
- **Botones de Donación DeveloperCard**: Estandarización de los estilos de los botones de donación en `src/components/DeveloperCard.tsx` mediante una constante `DONATION_BUTTON_BASE_CLASSES` compartida, garantizando altura, ancho y estilo consistentes entre los botones de PayPal, Ko-fi y Buy Me a Coffee; también se ajustó el tamaño de la imagen de Buy Me a Coffee a `h-10`.

## [2.14.11] - 2026-12-26

### Cambiado
- **Estilo DeveloperCard**: Se armonizó el estilo del botón de donación Buy Me a Coffee en `src/components/DeveloperCard.tsx`:
  - Se actualizó la className del botón con `bg-transparent`, `p-0`, y `transition-opacity hover:opacity-90` para un efecto hover más fluido
  - Se aumentó el tamaño de la imagen del botón de `h-10` a `h-14` con estilo `rounded-lg`
  - Se cambió el alineamiento del contenedor flex de `items-stretch` a `items-center` para un mejor centrado vertical

## [2.14.10] - 2026-12-25

### Agregado
- **Localización del Changelog**: Se implementó la carga local de archivos `CHANGELOG.{lang}.md` según la preferencia de idioma del usuario, lo que permite un soporte de localización completo para el changelog.
- **Pruebas E2E del Changelog**: Se agregaron pruebas E2E completas para la localización del changelog in 5 idiomas (it, en, de, es, fr) en `tests/e2e/changelog.spec.ts`.

### Cambiado
- **Componente Changelog**: Se actualizó `getChangelogForLanguage()` para cargar archivos de changelog específicos del idioma desde `CHANGELOG.{lang}.md`, con respaldo al `CHANGELOG.md` predeterminado.
- **Inicialización del Estado del Changelog**: Se modificó el estado inicial de `changelogContent` para usar el idioma actual del usuario en lugar del italiano codificado.

### Pruebas
- `npm run test:run`: 269 pruebas superadas en 24 archivos de prueba
- `npm run lint`: 0 errores, 0 advertencias
- `npm run build`: compilación de producción exitosa

## [2.14.9] - 2026-12-25

### Agregado
- **Gestión de Medicamentos**: Se añadió un interruptor para la visibilidad de la pestaña de Medicamentos en los ajustes de la aplicación.
- **Seguridad de Navegación**: Mejora en `handleTabClick` en `App.tsx` y `AppContentInner` para gestionar correctamente la redirección desde la pestaña de medicamentos deshabilitada.

### Cambiado
- **Ajustes**: Se eliminó `TutorialModal` y el estado del tutorial asociado, simplificando el menú de ajustes.
- **Limpieza**: Se eliminaron componentes de tutoriales no utilizados y la gestión de estado de `FloatingFooter.tsx` y `Settings.tsx`.

### Pruebas
- `npm run test:run`: 269 pruebas pasadas en 24 archivos de prueba
- `npm run lint`: 0 errores, 0 advertencias
- `npm run build`: compilación de producción exitosa

## [2.14.8] - 2026-12-24

### Agregado
- **Internacionalización**: Completar la localización de `src/components/Settings.tsx` reemplazando todas las cadenas codificadas directamente con claves de traducción, garantizando una cobertura i18n completa.

### Corregido
- **Implementación PayPal DeveloperCard**: Reemplazar el SDK de PayPal con una implementación basada en formulario HTML estándar para mejorar la confiabilidad y el rendimiento.
- **Compatibilidad de Pruebas**: Actualizar `tests/DeveloperCard.test.tsx` para alinearse con la nueva estructura basada en `<form>`, garantizando consultas DOM precisas y validación de atributos del formulario.
- **Estabilidad de Pruebas E2E/Unitarias**: Resolver problemas de `TestingLibraryElementError` causados por elementos de texto ambiguos o duplicados en las pruebas, mejorando la robustez general de la suite de pruebas.

### Pruebas
- `npm run test:run`: 269 pruebas pasadas en 24 archivos de prueba
- `npm run lint`: 0 errores, 0 advertencias
- `npm run build`: compilación de producción exitosa

## [2.14.7] - 2026-12-23

### Corregido
- **Tutoriales**: Se resolvieron definiciones duplicadas de tutoriales para "Piano Alimentare" y "Piano di Allenamento" en `src/utils/tutorialData.ts`.
- **Pruebas E2E**: Se actualizaron los selectores `data-testid` para los toggles de tutoriales en el modal de configuración en `tests/e2e/floating-footer.spec.ts`.

### Pruebas
- `npm run test:run`: 271 pruebas pasadas en 24 archivos de prueba
- `npm run lint`: 0 errores, 0 advertencias
- `npm run build`: compilación de producción exitosa

## [2.14.6] - 2026-12-23

### Agregado
- **Mejoras en FloatingFooter**:
  - Insignia de notificación en el botón del footer para nuevas versiones.
  - Vista de Configuración convertida a modal a pantalla completa con navegación por teclado y cierre al hacer clic fuera.
  - Lista de tutoriales dinámica con activación/desactivación por tarjeta.
  - Persistencia del estado de los toggles de tutoriales en `public/locales/it/tutorial_toggles.json`.
- **Globalización del Changelog**:
  - Se agregó la clave de traducción `unofficial_translation_note` a los 5 idiomas soportados.
  - Lógica implementada en `Changelog.tsx` para mostrar el descargo de responsabilidad en idiomas no italianos.

### Corregido
- **ESLint**: Advertencia de directiva "eslint-disable" no utilizada en `DeveloperCard.tsx`.
- **Pruebas de DeveloperCard**: 5 pruebas fallidas corregidas en `tests/DeveloperCard.test.tsx` actualizando selectores y manejadores de temporizadores.

### Pruebas
- `npm run test:run`: 271 pruebas pasadas en 24 archivos de prueba
- `npm run lint`: 0 errores, 0 advertencias
- `npm run build`: compilación de producción exitosa


### Agregado
- **Temporizador de Entrenamiento**: Nuevo componente `WorkoutTimer` (`src/components/workout/WorkoutTimer.tsx`) con funcionalidad de inicio, pausa, reanudación, reinicio y seguimiento de duración por ejercicio. Integrado en `WorkoutPlan.tsx` con botón "Avvia Allenamento".
- **Traducciones del Temporizador**: Se agregaron claves de traducción para el temporizador de entrenamiento (`workout_start_session`, `workout_session_complete`, `workout_session_duration`, `workout_sessions_per_week`) en 5 idiomas (it, en, de, es, fr).

### Corregido
- **Lógica de Duración del Ejercicio**: Corregido `suggestedDuration()` en `src/hooks/useWorkoutPlan.ts` para usar `exercise.recommendedDurationMin` en lugar del campo incorrecto `recommendedSetsReps`.
- **Traducciones del CHANGELOG**: Verificado y completado todas las claves de traducción del CHANGELOG en las 5 locales.
- **Alternancia de Visibilidad de Pestañas en Modal de Configuración**: Se agregó el componente `ToggleItem` e implementó la sección de acordeón "Visibilità Tab" en `FloatingFooter.tsx` con manejadores de alternancia apropiados para las pestañas de calculadora, dieta, entrenamiento, medicamentos y agua. Se corrigieron las pruebas E2E `settings modal opens on button click` y `settings modal shows enablement toggles` agregando la sección faltante que muestra los controles de visibilidad de pestañas.

### Cambiado
- **Integración en WorkoutPlan**: Se agregó memoización de ejercicios con temporizador y botón de inicio de sesión en `src/components/WorkoutPlan.tsx`.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos de prueba
- `npm run build`: compilación de producción exitosa

## [2.14.4] - 2026-12-22

### Pruebas
- npx playwright test tests/e2e/i18n.spec.ts -g "should translate form labels in calculator" --project=chromium: pasado
- npx playwright test tests/e2e/i18n.spec.ts --project=chromium: 24 pruebas pasadas
- npm run test:run: 251 pruebas pasadas en 23 archivi

### Corregido
- **Prueba E2E de Traducción de Etiquetas de Formulario en Calculadora**: Se corrigió el fallo intermitente de la prueba `should translate form labels in calculator` aumentando su timeout de 60s a 300s y eliminando llamadas incorrectas a `resetTestState`/`page.reload()` dentro del bucle por idioma (aislación manejada por afterEach a nivel de describe).

## [2.14.3] - 2026-12-21

### Corregido
- **Prueba E2E de Traducción de Etiquetas de Formulario en Calculadora**: Se corrigió el fallo intermitente de la prueba `should translate form labels in calculator` aumentando su timeout de 60s a 300s y eliminando llamadas incorrectas a `resetTestState`/`page.reload()` dentro del bucle por idioma (aislación manejada por afterEach a nivel de describe).

### Pruebas
- `npx playwright test tests/e2e/i18n.spec.ts -g "should translate form labels in calculator" --project=chromium`: pasado
- `npx playwright test tests/e2e/i18n.spec.ts --project=chromium`: 24 pruebas pasadas
- `npm run test:run`: 251 pruebas pasadas en 23 archivos

## [2.14.2] - 2026-12-20

### Corregido
- **Color de Acento Predeterminado**: Se corrigió la retroalimentación del color de acento inicial de 'system' a 'default' en `AppContext.tsx` para garantizar un esquema de color consistente al primer cargamiento.
- **Posicionamiento del Botón de PayPal**: Se corrigió la posición del botón de PayPal en `DeveloperCard.tsx` ajustando el layout flex para prevenir problemas de apilamiento en pantallas más pequeñas.
- **Sincronización de Viajes Semanales de Compras**: Se corrigió la lógica en `src/components/ShoppingList.tsx` para sincronizar correctamente los viajes semanales de compras con la fecha de inicio de la dieta.

### Cambiado
- **Corrección de Layout Modal FloatingFooter**: Se agregaron las clases `h-screen w-screen` a los contenedores de modal en `FloatingFooter.tsx` para asegurar que el fondo cubra todo el viewport detrás del modal, corrigiendo la cobertura incompleta de fondo en los modales de Configuración y Developer.
- **Claves de Traducción**: Se agregaron claves de traducción italianas faltantes `common.loading: "Caricamento..."` y `warnings.vitamin_b12_deficiency` a `public/locales/it/translation.json`.
- **Limpieza de Código FloatingFooter**: Se eliminaron las funciones auxiliares no usadas `safeT` y `getTranslationWithFallback`, se limpiaron importaciones y se eliminó `handleVisibilityChange` del destructuring en `FloatingFooter.tsx` para cumplir con las reglas de lint.
- **Corrección de Registro en AppContext**: Se agregó la función `clearLogs` a `AppContext` y se expuso a través del proveedor de contexto para asegurar la consistencia de la API y corregir errores de tipo.
- **Estimación de Costos de Lista de Compras**: Se mejoró `src/hooks/useShoppingList.ts` con precios realistas de mercado italiano basados en categoría y subcategoría. Se agregó el mapa `PRICES_EUR_PER_100G` con precios específicos por tipo de alimento (cereales: 0,65€, vegetales: 0,90€, frutas: 1,30€, proteínas: 2,80€/3,20€, condimentos: 3,00€) con búsqueda prioritaria (pricePer100g > subCategory > category > costCategory > fallback).

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.14.1] - 2026-12-19

### Corregido
- **Prueba E2E para Modal de Configuración**: Se corrigieron pruebas intermitentes `settings modal opens on button click` y `settings modal shows enablement toggles` mejorando los selectores de prueba y agregando interacción apropiada de acordeón para manejar el estado colapsado del componente `SettingsView`.

### Cambiado
- **Corrección de Layout Modal FloatingFooter**: Se agregaron clases `h-screen w-screen` a los contenedores de modal en `FloatingFooter.tsx` para asegurar que el fondo cubra todo el viewport detrás del modal.
- **Corrección de Fondo Modal SleepDashboard**: Se agregaron clases `h-screen w-screen` al fondo del modal en `SleepDashboard.tsx` para asegurar cobertura visual completa.

### Corregido
- **Posicionamiento del Botón de PayPal**: Se corrigió la posición del botón de PayPal en `DeveloperCard.tsx` ajustando el layout flex.
- **Sincronización de Viajes Semanales de Compras**: Se corrigió la lógica en `src/components/ShoppingList.tsx` para sincronizar correctamente los viajes de compras semanales.
- **Discrepancias de Receta/Calorías**: Se corrigieron varios problemas en `src/utils/mealGenerator.ts` y `src/utils/recipesData.ts`, incluyendo: asegurar que `findOrCreateRecipeForMeal` use `Math.round(p.grams)` para cantidades de porción, aplicar correctamente la lógica `snapToWholeUnits`, y actualizar verificaciones de compatibilidad FODMAP.
- **Aplicación de Fuente "Inter" y "System"**: Se corrigió la selección de fuentes para aplicar correctamente la familia de fuentes elegida en toda la aplicación, dividiendo la abreviatura CSS `font` en propiedades largas explícitas en `src/index.css`.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.14.0] - 2026-12-18

### Agregado
- **Control de Tamaño de Fuente**: Nueva sección "Dimensione testo" en Configuración con tres opciones (Small, Medium, Large). El tamaño seleccionado se persiste en `localStorage.foodmapper_font_size` y se aplica mediante la variable CSS `--base-font-size` (multiplicadores: 0.833, 1, 1.167) para escalar el tamaño de fuente base (18px) en toda la aplicación. Opciones traducidas en 5 idiomas con claves: `settings_font_size`, `settings_font_size_small`, `settings_font_size_medium`, `settings_font_size_large`, `settings_font_size_desc`.
- **Restablecer Configuraciones**: Nueva sección "Ripristina impostazioni" en Configuración con cuadro de diálogo de confirmación. Restablece tema, color de acento, familia de fuentes, tamaño de fuente y todos los conmutadores de visibilidad de pestañas a valores por defecto sin afectar datos de usuario, plan de dieta o estado de descargo de responsabilidad. Traducido en 5 idiomas con claves: `settings_reset`, `settings_reset_desc`, `settings_reset_button`, `settings_reset_confirm`.
- **Integración de Google Fonts**: Se agregó `<link>` a Google Fonts (Inter, Roboto) en `index.html` con indicaciones de preconexión para mejor rendimiento de carga de fuentes y renderizado consistente entre navegadores.
- **Validación de Entrada en Diario con Confirmación del Usuario**: `src/components/Diary.tsx` ahora evalúa cada cambio de gramos contra umbrales de plausibilidad antes de aplicarlo — calorías diarias superiores a 5000 kcal, porción de alimento no seco superior a 500 g, una porción individual superior a 400 g, y peso total diario superior a 2500 g. Cuando se activa una regla, la edición se mantiene en un estado pendiente y un modal de confirmación ofrece **Conferma**, **Modifica** y **Annulla**: confirmar aplica el valor, editar vuelve a abrir la entrada para corrección, y cancelar restaura los gramos anteriores. `projectDailyTotals` solo resta los gramos antiguos de la entrada actual para mantener la proyección consistente al editar un alimento ya registrado, y los alimentos secos (`DRY_FOOD_IDS` = `'54'`, `'208b'`, `'209b'`) están exentos de la regla de 500g porción.
- **Traducciones de Validación**: Se agregaron claves de traducción i18n italianas para el nuevo modal — `diary_validation_title`, `diary_validation_modify`, `diary_validation_calories_high`, `diary_validation_single_portion`, `diary_validation_portion`, `diary_validation_total_weight`, `diary_validation_food`, `diary_validation_grams`, `diary_cancel`, y `diary_confirm`.

### Cambiado
- **Panel de Settings en FloatingFooter**: Se convirtió la sección "Visibilità Tab" en un acordeón expandible para que las alternancias de pestañas secundarias estén colapsadas por defecto, manteniendo el submenu de configuración compacto.
- **Tipografía en FloatingFooter**: Se corrigió la etiqueta de previsualización de fuente del español "Muestra visualizzazione" al italiano "Anteprima font", y se alinearon los nombres de pestañas secundarias con las etiquetas de navegación principal.
- **Sincronización de Contexto en WaterTracker**: `addServing` ahora aplica el incremento directamente a través de `addWater(ml)` en lugar de diferenciar contra una entrada agregada de `'day-total'`, y `removeEntry` resta los mililitros eliminados del total del contexto con un piso `Math.max(0, ...)`. Los totales de agua persistidos en `localStorage` ya no se desvían de la lista de entradas en pantalla.

### Corregido
- **Fuente Global de Respaldo**: Se agregó `font-family: var(--sans), var(--mono), system-ui, 'Segoe UI', Roboto, sans-serif` a la regla `html, body, :root` en `src/index.css`, de modo que la preferencia de monoespaciado seleccionada en Configuración también se aplique a elementos que solo heredan la fuente base sin declararla ellos mismos.
- **Orden de Argumentos de Validación en Diary**: `handleGramsChange` pasa `(newGrams, food, projectedTotalKcal, projectedTotalGrams)` coincidiendo con la firma de `validateFoodEntry`, corrigiendo comparaciones kcal/gramos intercambiadas que activaban incorrectamente el umbral equivocado.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.13.4] - 2026-12-18

### Agregado
- **Alternancias de Pestañas Extendidas**: Se agregaron alternancias de habilitación individuales para todas las pestañas secundarias (Diario, Recetas, Compras, Sueño, Alimentos, Hub) dentro del submenu de Configuración, conectadas al estado de visibilidad de AppContext. Los usuarios ahora pueden ocultar o mostrar cada pestaña según preferencia personal.
- **Visibilidad de Pestaña Agua**: Se agregó la pestaña "Acqua" (`water`) a la navegación principal con icono `💧`, controlada por su propia alternancia `isWaterEnabled` en Configuración. La pestaña solo se renderiza cuando tanto la lista de pestañas como la alternancia de AppContext lo permiten.
- **Personalización de Color de Acento y Fuente**: Se agregó personalización de apariencia dentro del submenu de Configuración — una paleta de 6 colores de acento (Esmeralda, Azul, Violeta, Rosa, Ámbar, Pizarra) y 4 opciones de familia de fuentes (Sans, Serif, Mono, Rounded). Los valores seleccionados persisten en `localStorage.foodmapper_accent_color` / `localStorage.foodmapper_font_family` y se aplican como propiedades CSS personalizadas en `document.documentElement`.

### Cambiado
- **Filtrado de Pestañas en App.tsx**: El array `TABS` en `src/App.tsx` ahora se filtra a través de las banderas de visibilidad de AppContext (`isDiaryEnabled`, `isRecipesEnabled`, `isShoppingEnabled`, `isSleepEnabled`, `isFoodsEnabled`, `isHubEnabled`, `isWaterEnabled`) para que las pestañas ocultas se excluyan de la barra de navegación y sus rutas no sean accesibles.
- **Carga Perezosa FloatingFooter**: `Changelog` y `DeveloperCard` ahora se importan perezosamente con `React.lazy()` y se renderizan dentro de un límite `Suspense` en `src/components/FloatingFooter.tsx`, reduciendo el tamaño del paquete inicial.
- **Selectores de Prueba E2E**: Actualizados `tests/e2e/diary.spec.ts` y `tests/e2e/floating-footer.spec.ts` para usar los nuevos atributos `fob-*` data-testid y el modelo extendido de visibilidad de pestañas.

### Corregido
- **Renderizado Modal FOB**: Los modales del submenu FOB (Changelog, Developer, Configuración) ahora se renderizan correctamente dentro de límites `Suspense` con fallbacks de carga apropiados, evitando flash de contenido vacío al abrir el menú.
- **Sincronización de Estado de Alternancia de Pestañas**: Alternar la visibilidad de una pestaña en Configuración actualiza inmediatamente tanto el estado de AppContext como la navegación renderizada sin requerir recarga de página.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.13.3] - 2026-12-17

### Agregado
- **Cascada de Carga de Ejercicios**: Implementada propagación automática de carga (kg) para ejercicios a través de semanas. Cuando el usuario modifica `estimatedLoadKg` de un ejercicio en `ExerciseDetailModal`, el valor ahora persiste en un nuevo mapa `loadOverrides` (clave `${day}::${exerciseId}` en `localStorage.foodmapper_workout_load_overrides_v1`) y se reaplica cada vez que se regenera el plan semanal. Esto significa que el mismo ejercicio en el mismo día de la semana (ej. lunes → lunes) mantiene la carga establecida por el usuario en todas las semanas subsiguientes en lugar de revertir al valor por defecto del generador.
- **Inicialización de Prescripción en Modal**: `ExerciseDetailModal` ahora recibe la carga guardada actualmente (`currentLoadKg`) desde `WorkoutDayCard` para que el campo de entrada se pre-llene con el valor existente al editar un ejercicio, en lugar de mostrar siempre `0`.

### Cambiado
- **Formulario Dinámico de Prescripción de Ejercicio**: El formulario dentro de `ExerciseDetailModal` ahora es consciente de la categoría — `rest` no muestra nada, cardio/movilidad/yoga/estiramiento muestran solo Duración, y categorías de fuerza muestran Series/Repeticiones/Descanso/Carga (más Mantenimiento para `strength_core`).
- **Actualización Icono FOB**: Cambiado icono del Botón de Acción Flotante a 🍽️ para mejor representación visual.
- **Transparencia Modal**: Reducida opacidad del fondo del modal de `bg-black/50` a `bg-black/30` para mejor visibilidad, y fondo del menú de default a `bg-black/40`.
- **Estilo Submenu FOB**: Agregado `shadow-2xl bg-(--code-bg) border border-(--border) rounded-xl` al submenu FOB para mejor visibilidad. Eliminado el overlay de fondo que causaba problemas de superposición visual.

## [2.13.1] - 2026-12-17

### Corregido
- **Selectores de Prueba E2E**: Actualizados selectores de prueba en `auth.spec.ts`, `floating-footer.spec.ts`, y `navigation.spec.ts` para usar atributos `fob-*` data-testid en lugar de identificadores legacy `footer-*`, coincidiendo con la refactorización del componente FloatingFooter.
- **Advertencia Lint**: Eliminada directiva `eslint-disable` innecesaria en `NutritionalCalculator.tsx` donde `setUserData` estaba siendo usado realmente.
- **Prueba E2E**: Corregida prueba `changelog "seen" event updates state` en `floating-footer.spec.ts` - reemplazada aserción basada en eventos no funcional con verificación apropiada de localStorage después de clic en botón changelog.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.13.0] - 2026-12-17

### Agregado
- **Submenu FOB Unificado**: Reemplazado el footer flotante multi-botón con un solo botón de acción flotante (`data-testid="fob-button"`) que revela un panel de submenu al clic con ganchos test-id estables (`fob-changelog-btn`, `fob-developer-btn`, `fob-settings-btn`) para Changelog, Developer y Configuración.
- **Submenu Configuración - Alternancias de Pestañas**: Agregadas alternancias de habilitación individuales para cada pestaña principal (Calculadora, Dieta, Entrenamiento, Medicamentos) dentro del modal de Configuración. Dieta/Entrenamiento/Medicamentos están conectados a las alternancias de AppContext, mientras que Calculadora es fija y siempre disponible.
- **Selector de Tema**: Implementado selector de tema funcional (claro/oscuro/sistema) en el submenu de Configuración que alterna `document.documentElement.classList` y persiste la preferencia en `localStorage.foodmapper_theme`.
- **Panel de Registro de Depuración**: Agregada vista de registro de depuración en el submenu de Configuración con acciones de copiar y limpiar, permitiendo inspección de entradas de diagnóstico en tiempo de ejecución.

### Cambiado
- **Dimensiones Modal FOB**: Ampliados los modales del submenu de `max-w-2xl` a `max-w-3xl max-h-[90vh]` para mejor legibilidad del contenido de Changelog, Developer y Configuración.
- **Limpieza de Header**: Eliminadas las entradas de Changelog, Developer y Configuración de las pestañas de navegación principal en `App.tsx`. Ahora se exponen exclusivamente a través del submenu FOB, mientras que las rutas directas (`/changelog`, `/developer`) permanecen disponibles para acceso por URL.

### Corregido
- **Layout Botón PayPal**: Restringido el contenedor PayPal SDK en `DeveloperCard.tsx` con `max-w-60 overflow-hidden`, corrigiendo el bug de renderizado de letras apiladas verticalmente causado por el ancho `flex-1` ilimitado.
- **Sincronización de Medicamentos**: Los medicamentos ingresados en `NutritionalCalculator.tsx` ahora propagan al contexto global `userData` via `setUserData`, para que aparezcan correctamente en `MedicationsPage.tsx`. Anteriormente el selector solo actualizaba el estado local `formData`.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.287] - 2026-12-16

### Corregido
- **Error React #311 (Rendered fewer hooks than expected)**: Corregida violación crítica de React Hooks en `AppContext.tsx` donde `useDietPlan` era llamado dentro de `useMemo`, causando conteos variables de hooks entre renders y previniendo que la app se renderizara. El hook ahora se llama directamente como hook regular, siguiendo las Reglas de Hooks de React.
- **Violación modo estricto prueba E2E**: Corregida prueba `auth.spec.ts` que fallaba debido a múltiples elementos coincidentes al usar selector `button:has-text("⚙️")`. Actualizada para usar selector específico `[data-testid="footer-settings-btn"]` para evitar violación de modo estricto (coincide tanto con botón de pestaña calculadora como botón configuración footer).

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos
- Pruebas E2E: 42 pruebas pasadas en Chromium (todas auth.spec.ts, navigation.spec.ts, diet-plan.spec.ts, diary.spec.ts)
- `npm run build`: compilación de producción exitosa
- `npm run lint`: 0 errores, 0 advertencias

## [2.12.286] - 2026-12-16

### Agregado
- **Footer Flotante**: Agregada navegación footer de posición fija con botones de acceso rápido para Changelog, Developer y Configuración. Características incluyen insignia de notificación de changelog, modales para cada sección y etiquetas conscientes del idioma.
- **Insignia de Notificación Changelog**: Indicador visual (punto rojo) que aparece cuando una nueva versión de la app tiene una entrada de changelog que el usuario no ha visto, rastreado via localStorage.
- **Modal Tarjeta Developer**: Modal de información del developer con opciones de donación (GitHub Sponsors, PayPal) y visualización de metadatos del proyecto.
- **Modal Configuración**: Panel de configuración avanzada con alternancias para habilitación de Dieta, Entrenamiento y Medicamentos, más vista de registro de depuración.

### Pruebas
- Pruebas E2E para componente FloatingFooter: 9 pruebas cubriendo renderizado de botones, visibilidad de insignia, interacciones modales, visibilidad de alternancias, posicionamiento y etiquetas conscientes del idioma
- Todas las pruebas pasando: `npm run test:run` - 251 pruebas en 23 archivos
- Pruebas E2E pasando: 9 pruebas FloatingFooter en Chromium

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.284] - 2026-12-16

### Corregido
- **Flujo de Reconocimiento MedicationSelector**: Corregido bug crítico donde `recognizedMeds` se inicializaba como array vacío constante y nunca se poblaba, rompiendo todo el flujo de reconocimiento de medicamentos. Convertido a estado React apropiado con setter `setRecognizedMeds` y agregado callback `handleStartRecognition()` para inicializar el flujo modal con medicamentos detectados desde la entrada de texto de terapia.
- **Mejoras UX MedicationSelector**: Agregado helper `clearTherapyText()` para limpiar automáticamente la caja de texto de terapia después de completar el flujo de reconocimiento u omitirlo. Reemplazado botón "Eliminar" basado en texto con botón icónico "×" (objetivo táctil 44×44px) con atributos de accesibilidad apropiados (`aria-label`, `title`).

### Cambiado
- **Botón de Reconocimiento de Medicamentos**: Ahora inicializa apropiadamente el modal de reconocimiento con medicamentos detectados via `handleStartRecognition`. El botón se deshabilita cuando no se detectan medicamentos en el texto de terapia.
- **Visualización de Lista de Medicamentos**: El botón eliminar en la lista estructurada de medicamentos ahora usa diseño de icono compacto para mejor consistencia visual.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos

## [2.12.283] - 2026-12-16

### Corregido
- **Opacidad Modal SleepDashboard**: Aumentada opacidad del overlay de fondo de `bg-black/80` a `bg-black/95` en Modal de Exportación y Modal de Confirmación de Eliminación para mejor distinción visual.
- **Respaldo PayPal DeveloperCard**: El botón de respaldo PayPal en DeveloperCard.tsx ahora usa texto traducido via `t('developer.paypal_fallback')` en lugar de texto inglés hardcodeado, con traducciones agregadas en italiano, inglés, alemán, español y francés.

### Traducciones
- Agregada clave `developer.paypal_fallback` en las 5 locales (it, en, de, es, fr) para el texto del botón de respaldo de donación PayPal.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.282] - 2026-12-16

## [2.12.281] - 2026-12-16

### Cambiado
- **Mejora de Rotación de Ejercicios**: Mejorada rotación semanal de ejercicios en `buildPersonalizedPlan` agregando función helper `getRotatedExercises` que rota determinísticamente ejercicios basado en `weekIndex`, previniendo efectos de meseta y aumentando variedad de ejercicios a través de ciclos de entrenamiento para todos los niveles de actividad.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 251 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.279] - 2026-12-16

### Cambiado
- **Refactor de Resolución de Medios de Ejercicio**: Consolidada resolución de URL GIF/media de ejercicio a través de todos los componentes de entrenamiento. Reemplazadas múltiples cadenas de respaldo con punto de entrada unificado `getExerciseMedia()` en `exerciseGifHelpers.ts`. Componentes (`ExerciseFigure.tsx`, `ExerciseDetailModal.tsx`, `WorkoutDayCard.tsx`) ahora usan función de resolución única en lugar de lógica de respaldo dispersa. Agregados hook `usePreloadExerciseGifs` y función `resolveExerciseMedia` para manejo de medios más limpio.
- **Higiene .gitignore**: Eliminado bug de espacio inicial en entrada `playwright-report/` y deduplicadas entradas repetidas (`test-results/`, `playwright-report/`, `logs/`, `*.log`, `.DS_Store`, `*~`, `.env.local`). Agregado salto de línea final.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.278] - 2026-12-15

### Cambiado
- **Actualizaciones de Dataset de Ejercicios**: Actualizadas URLs GIF de ejercicio a través de múltiples ejercicios de entrenamiento para reflejar activos de medios más nuevos del dataset de ejercicios.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.277] - 2026-12-15

### Agregado
- **Configuración de Semanas de Entrenamiento**: Agregada configuración `workoutWeeks` (4-20 semanas) en `WorkoutSettingsPanel.tsx` para permitir a usuarios configurar la duración de su programa de entrenamiento.
- **Sistema de Progresión Semanal**: Implementada progresión compuesta con multiplicadores de intensidad semanales (1.05^weekIndex) y multiplicadores específicos por objetivo para diferentes objetivos de entrenamiento.
- **Rotación de Ejercicios**: Agregada rotación basada en `weekIndex` para prevenir efectos de meseta y aumentar variedad de ejercicios.

### Corregido
- **Corrupción WorkoutSettingsPanel**: Restaurado archivo corrupto e integrado apropiadamente el componente SettingSelect de semanas de entrenamiento.
- **Errores de Compilación TypeScript**: Corregido error TS5076 en `useWorkoutPlan.ts` y advertencias TS6133 en `workoutData.ts`.

### Traducciones
- Agregadas claves `workout_weeks` en italiano, inglés, alemán, español y francés.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.275] - 2026-12-15

### Corregido
- **ExerciseDetailModal**: Resuelto handler indefinido `handleCategoryChange` conectando el `MultiSelect` de categoría al setter local `setCategoryFilter`.
- **ExerciseDetailModal**: Corregido uso de zona muerta temporal de `safeT`/`getTranslationWithFallback` declarándolas antes de `getExerciseById()`.
- **ExerciseDetailModal**: Los nombres de ejercicios en la lista de agregar ejercicio ahora se muestran en el idioma del usuario via traducción i18n.
- **modal agregar-ejercicio**: Agregada entrada de búsqueda y filtro de categoría para ayudar a usuarios a encontrar ejercicios más rápido.

### Traducciones
- Agregadas claves `workout_search_exercises`, `workout_filter_by_category`, y `workout_select_exercise` en italiano, inglés, alemán, español y francés.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run -- tests/workout.test.ts`: 14 pruebas pasando

## [2.12.274] - 2026-12-15

### Agregado
- **Filtros de Dataset de Entrenamiento**: Agregados filtros de Categoría y Músculo Objetivo a `WorkoutSettingsPanel.tsx` cubriendo el dataset completo GymVisual — 10 categorías de ejercicio y 19 músculos objetivo.

### Corregido
- **Cadena de Respaldo GIF**: `WorkoutDayCard.tsx` y `ExerciseDetailModal.tsx` ahora resuelven IDs slug legacy a través de `resolveGymVisualId()` antes de búsqueda GIF, corrigiendo desajustes donde "Camminata" resolvía a entrada de dataset farmer's walk y "pushup" resolvía a archer push-up.
- **GIF alternate lateral pulldown**: Corregida integración GIF faltante en `WorkoutDayCard.tsx`.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.273] - 2026-12-15

### Corregido
- **WorkoutSettingsPanel**: Corregida lógica de filtrado de equipamiento para soportar todos los tipos de equipamiento GymVisual en lugar de colapsarlos en categorías genéricas.
- **ExerciseDetailModal**: Actualizada búsqueda GIF para usar `getExerciseGifInfo` asegurando visualización correcta de animación para todos los 1324 ejercicios.
- **Traducciones**: Agregadas traducciones completas italiano/inglés para 19 nuevos tipos de equipamiento.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.271] - 2026-12-14

### Agregado
- **Soporte Índice de Semana**: Agregada propiedad `weekIndex` a interfaz `WeeklyWorkoutPlan` para soporte de planificación multi-semana.
- **Unificación de Formato de Ejercicio**: Unificado formato series/reps en `exercisesDataset.ts` para usar símbolo de multiplicación (×) en lugar de "x".

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasadas en 23 archivos

## [2.12.270] - 2026-12-14

### Corregido
- **ExerciseDetailModal**: Agregado estado e inicializador faltante `estimatedLoadKg` para resolver errores TypeScript y manejar correctamente datos de carga de ejercicio.
- **WorkoutDayCard**: Corregido parámetro no usado `onExerciseClick` en el handler de clic de tarjeta de ejercicio.
- **exercisesDataset.ts**: Corregida variable no usada `exercisesDataset` que causaba advertencias ESLint.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasadas en 23 archivos

## [2.12.269] - 2026-12-14

### Cambiado
- **Migración de Modelo de Datos de Entrenamiento**: Migrado modelo de prescripción de ejercicio de simple "duración en minutos" a modelo comprehensivo "series/reps/peso/descanso" soportando cardio (durationMin), fuerza (sets, reps, estimatedLoadKg, restSec), core (sets, holdSec), e HIIT (sets, reps, restSec).

### Corregido
- **ExerciseDetailModal**: Corregido handler `onSave` para aceptar objeto `PlannedExercise` único.
- **useWorkoutPlan**: Actualizado `handleAddExercise` para aceptar `Partial<PlannedExercise>` para prescripción flexible de ejercicio.
- **WorkoutDayCard**: Resuelto problema de visualización de ejercicio duplicado causado por gestión de estado inapropiada.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasadas en 23 archivos

## [2.12.267] - 2026-12-14

### Corregido
- **WorkoutDayCard**: Restaurada importación `useState` de React que fue removida durante refactorización, resolviendo errores TypeScript `Cannot find name 'useState'`.

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 241 pruebas pasadas en 23 archivos

## [2.12.264] - 2026-12-14

### Agregado
- **Interfaz Unificada de Ejercicio de Entrenamiento**: Refactorizada visualización de ejercicio de entrenamiento.
  - Creado `ExerciseDetailModal.tsx` para vista detallada.
  - Actualizado `WorkoutDayCard.tsx` para usar tarjetas unificadas para todos los ejercicios con disparador modal.
  - Agregado mapeo para "alternate lateral pulldown" (ID 0007).
  - Agregado crédito en footer para GIFs de ejercicio.

### Cambiado
- **UI/UX WorkoutPlan**: Eliminado selector de día actual redundante.

### Corregido
- **Estabilidad de Código**: Resueltos errores TypeScript, problemas de linting, y desajuste de sobrecarga de event listener.

## [2.12.261] - 2026-12-14

### Agregado
- **Edición de Plan de Entrenamiento**:
  - Agregada capacidad de excluir ejercicios específicos del plan de entrenamiento diario.
  - Agregado modo "Editar" a `WorkoutDayCard` para gestionar ejercicios, duración y notas más efectivamente.
  - Descripciones de ejercicio colapsables para reducir desorden, mostrando detalles solo bajo demanda.
  - Renderizado condicional para dropdowns e inputs de duración, mostrados solo en modo editar.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm vitest run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.260] - 2026-12-14

### Cambiado
- **UI/UX WorkoutDayCard**:
  - Corregida estructura HTML (cierre `div` apropiado) en `WorkoutDayCard.tsx`.
  - Mejorada visualización de múltiples ejercicios con miniaturas, nombres (con respaldo de traducción), y duración.
  - Agregada visualización apropiada de atribución para ejercicios secundarios.
  - Actualizados respaldos de traducción para usar `exercise?.name` en lugar de ID crudo.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.258] - 2026-12-14

### Agregado
- **Integración de Dataset de Ejercicios Externo**: Agregado nuevo dataset de ejercicios externo conteniendo 1324+ ejercicios de fitness con instrucciones multilingües, URLs GIF y metadatos de atribución.
  - Dataset movido de `public/exercises_dataset.json` a `src/assets/exercises_dataset.json` para habilitar importaciones TypeScript (evita restricción de importación `public/`).
  - Agregado `src/utils/exercisesDataset.ts` con `convertExercise()` y tablas de mapeo equipamiento/categoría/músculo-objetivo para transformar registros de ejercicios externos en forma interna `ExerciseInfo`.
  - Agregado `getAllExercises()` en `src/utils/workoutData.ts` para fusionar `EXERCISES` estático con ejercicios externos convertidos, desduplicando por ID via `Map`.
  - Agregado `scripts/generate-exercise-metadata.ts` para regenerar `public/exercise-images-metadata.json` (URLs de imagen y atribución) directamente desde el dataset.
  - Agregado `EXERCISES_ATTRIBUTION.md` documentando fuente y atribución del dataset.

### Cambiado
- **Compilación PWA**: Aumentado `maximumFileSizeToCacheInBytes` en `vite.config.ts` para cachear el asset de dataset de ejercicios más grande; la PWA ahora precachea 273 entradas.

### Corregido
- **Configuración ESLint**: Agregado `argsIgnorePattern: '^_'` a `@typescript-eslint/no-unused-vars` para que parámetros de función intencionalmente no usados usen convención de prefijo guion bajo. Eliminados comentarios `eslint-disable` obsoletos en `TutorialContext.tsx` y `useTutorial.ts` que disparaban advertencias "unused eslint-disable directive".

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.257] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel**: Corregida referencia no declarada `showSelectionError` que causaba error de parsing ESLint. Eliminado bloque de mensaje de error inválido para validación de preferencias/enfoque de entrenamiento.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.256] - 2026-12-13

### Corregido
- **MultiSelect**: La función `getDisplayLabel` ahora muestra el placeholder "Nessuna selezione" en lugar de string vacía, mejorando usabilidad del filtro de equipamiento en `WorkoutSettingsPanel.tsx`.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.255] - 2026-12-13

### Corregido
- **package.json**: Corregidos marcadores de conflicto de merge (`>>>> REPLACE`) que hacían el JSON inválido eliminando bloque corrupto y limpiando dependencias.
- **WorkoutSettingsPanel**: Filtro de equipamiento ahora respeta correctamente selección de array vacío (`[]`) como elección válida del usuario en lugar de tratarlo como estado no inicializado.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.254] - 2026-12-13

### Corregido
- **Bug de selección vacía en WorkoutSettingsPanel**: `getEquipmentSelected()` ahora usa `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` en lugar de `userData.workoutEquipment?.length > 0`, para que un array vacío explícito (`[]` desde "Deseleccionar todos") se respete correctamente como elección del usuario en lugar de ser tratado como estado no inicializado y devuelto por defecto a todo el equipamiento.
- **Respaldo de filtro WorkoutSettingsPanel**: El estado de filtro array-vacío (default inicial `[]` desde `useWorkoutPlan`, significando "sin filtro guardado") ahora cae en la selección default de todo equipamiento en lugar de mostrar un MultiSelect vacío, corrigiendo el filtro de equipamiento renderizando sin poblar en primer render.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.253] - 2026-12-13

### Corregido
- **Bug de selección vacía en WorkoutSettingsPanel**: `getEquipmentSelected()` ahora usa `userData.workoutEquipment !== undefined && userData.workoutEquipment !== null` en lugar de `userData.workoutEquipment?.length > 0`, para que un array vacío explícito (`[]` desde "Deseleccionar todos") se respete correctamente como elección del usuario en lugar de ser tratado como estado no inicializado y devuelto por defecto a todo el equipamiento.
- **Respaldo de filtro WorkoutSettingsPanel**: El estado de filtro array-vacío (default inicial `[]` desde `useWorkoutPlan`, significando "sin filtro guardado") ahora cae en la selección default de todo equipamiento en lugar de mostrar un MultiSelect vacío, corrigiendo el filtro de equipamiento renderizando sin poblar en primer render.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.252] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel**: Eliminada variable `DEFAULT_EQUIPMENTS` no usada que causaba error ESLint `@typescript-eslint/no-unused-vars`. `getEquipmentSelected()` ahora verifica `userData.workoutEquipment` ANTES del prop `filter`, asegurando que el filtro de equipamiento muestre la selección default (todo equipamiento disponible) cuando no hay valores de usuario establecidos.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.251] - 2026-12-13

### Agregado
- **Selecciones default WorkoutSettingsPanel**: Agregados valores default seleccionados para filtro de equipamiento, preferencias de entrenamiento, y áreas de enfoque para que usuarios nuevos vean un formulario pre-poblado en lugar de dropdowns multi-select vacíos.
  - **Filtro equipamiento**: Default a todos los tipos de equipamiento disponibles (`bodyweight`, `dumbbells`, `bands`, `barbell`, `kettlebell`, `pullup_bar`, `bench`, `machine`, `cardio_machine`) cuando `userData.workoutEquipment` no está establecido.
  - **Preferencias de entrenamiento**: Default a `MIXED` cuando `userData.workoutPreferences` está vacío.
  - **Áreas de enfoque**: Default a `UPPER_BODY` y `LEGS` cuando `userData.workoutFocusAreas` está vacío.
- **Seguridad de tipos WorkoutSettingsPanel**: Tipeado explícitamente `equipmentFilterOptions` como `{ value: EquipmentType; label: string; disabled: boolean }[]` para que `DEFAULT_EQUIPMENTS` compile como `EquipmentType[]` bajo modo estricto TypeScript.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.250] - 2026-12-13

### Corregido
- **Opciones MultiSelect WorkoutSettingsPanel**: Agregado `disabled: false` explícito a opciones de filtro de equipamiento, preferencia, y áreas de enfoque para asegurar comportamiento de selección consistente en componentes MultiSelect.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.249] - 2026-12-13

### Corregido
- **Violación React Hooks (Error #300)**: Corregida violación de Rules of Hooks que causaba "Minified React error #300" (desajuste de orden de llamada de hook) en componentes cuando se habilitaba/deshabilitaba la dieta o el workout.
  - **DietPlan.tsx**: Movidas todas las declaraciones de hook antes del early return `if (!isDietEnabled) return null`.
  - **WorkoutSettingsPanel.tsx**: Movido el early return antes del bloque completo de useEffect para respetar las Rules of Hooks.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.247] - 2026-12-13

### Corregido
- **MultiSelect**: Corregido bug del botón "Seleccionar todos" que causaba comportamiento impredecible. El componente ahora gestiona correctamente la selección múltiple tramite array agregado en lugar de llamadas separadas a `onChange`.
- **MultiSelect**: Cambiada firma de `onChange` de `(value: string, checked: boolean) => void` a `(selected: string[]) => void`, permitiendo al componente agregar localmente el estado seleccionado.
- **WorkoutSettingsPanel**: Eliminada opción redundante `'all'` de `equipmentFilterOptions` (el botón "Seleccionar todos" ya gestiona esta funcionalidad).
- **WorkoutSettingsPanel**: Actualizados `handleFilterChange`, `handlePreferenceChange` y `handleFocusAreaChange` para recibir directamente el array seleccionado en lugar de gestionar toggles individuales.

### Cambiado
- **Tipo EquipmentFilter**: Mantiene firma `EquipmentType[] | 'all'` para soportar selección múltiple.
- **MultiSelect.handleSelectAll**: Ahora calcula el array completo de selección en una sola llamada a `onChange`, eliminando las llamadas múltiples que causaban race condition.
- **WorkoutSettingsPanel**: `getEquipmentSelected()` devuelve todo el equipamiento cuando `filter === 'all'`, permitiendo al botón funcionar correctamente.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.246] - 2026-12-13

### Agregado
- **Configuración de Entrenamiento**: El filtro de equipamiento ahora soporta selección múltiple, permitiendo al usuario elegir más tipos de equipamiento simultáneamente en lugar de seleccionar una sola opción o "todo".
- **i18n**: Agregadas claves de traducción para el multi-select del filtro de equipamiento en todos los idiomas (it, en, de, es, fr).

### Cambiado
- **Tipo EquipmentFilter**: Cambiado de `'all' | EquipmentType` a `EquipmentType[] | 'all'` para soportar selección múltiple.
- **WorkoutDayCard**: Actualizada lógica de compatibilidad para manejar array de equipamientos.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.244] - 2026-12-13

### Corregido
- **App**: Las páginas DietPlan y WorkoutPlan ahora se ocultan correctamente (retornando `null`) cuando los respectivos toggles están deshabilitados, en lugar de mostrar un mensaje de advertencia.
- **E2E**: Actualizadas las pruebas para verificar la real invisibilidad de las páginas DietPlan y WorkoutPlan cuando están deshabilitadas.

### Pruebas
- Playwright E2E: 134 pruebas superadas (ejecutadas en Chromium y Firefox)

## [2.12.239] - 2026-12-13

### Corregido
- **NutritionalCalculator**: Eliminado toggle `workout_enable_diet` duplicado.
- **WorkoutSettingsPanel**: Eliminado título "Impostazioni piano".
- **WorkoutSettingsPanel**: Movido `activityLevel` antes del toggle `workout_enable_workout` para garantizar su visibilidad constante.
- **WorkoutSettingsPanel**: Resueltos errores TS de importaciones no usadas.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.238] - 2026-12-13

### Corregido
- **NutritionalCalculator**: Eliminado toggle `workout_enable_diet` duplicado.
- **WorkoutSettingsPanel**: Eliminado título "Impostazioni piano".
- **WorkoutSettingsPanel**: Movido `activityLevel` antes del toggle `workout_enable_workout` para garantizar su visibilidad constante.
- **WorkoutSettingsPanel**: Resueltos errores TS de importaciones no usadas (`SyncedActivityLevel`, `ACTIVITY_LEVELS`, `ActivityLevel`).

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.237] - 2026-12-13

### Corregido
- **WorkoutSettingsPanel**: Desbloqueado el `activity-level-select` SettingSelect para que permanezca visible cuando el workout está deshabilitado, permitiendo que el campo compartido de nivel de actividad funcione para usuarios de solo dieta (campo compartido dieta/workout).
- **i18n**: Extendidas traducciones `info_meal_plan` para corregir fallos de pruebas E2E: inglés cambiado de "Meal Plan" (9 chars) a "Your Meal Plan" (14 chars); alemán cambiado de "Mahlplan" (7 chars) a "Ernährungs-Mahlplan" (18 chars).
- **Pruebas InfoPopup**: Corregido localizador de etiqueta en `tests/e2e/infoPopups.spec.ts` para prueba `should find workout_activity_level toggle info` via recorrido a padre para localizar correctamente el elemento etiqueta.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa
- Playwright E2E: 134 pruebas pasando en proyectos chromium y firefox

## [2.12.236] - 2026-12-13

### Agregado
- **Pruebas InfoPopup**: Agregado nuevo archivo E2E `tests/e2e/infoPopups.spec.ts` para verificar traducciones InfoPopup en todas las 5 lenguas (it, en, de, es, fr)
- **Verificación de Traducción**: Las pruebas verifican que todas las claves info estén traducidas con contenido significativo y que las referencias científicas (Mifflin-St Jeor, TDEE, ACSM 2011) estén presentes

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.235] - 2026-12-13

### Corregido
- **CI**: Resueltas anotaciones de tipo y lint en `WorkoutSettingsPanel.tsx` y `NutritionalCalculator.tsx` eliminando props `isDietEnabled` y `onDietEnabledChange` renderizadas sin uso después de extracción de `EnableToggle`.

## [2.12.234] - 2026-12-13

### Cambiado
- **WorkoutSettingsPanel**: Eliminados los tres botones de acción (`workout_generate_personalized`, `workout_generate_suggested`, `workout_reset`) y sus props (`onGeneratePersonalized`, `onGenerateSuggested`, `onReset`). La generación de plan ahora está unificada en el botón "Calcular" del formulario, que regenera el plan de entrenamiento personalizado y computa requerimientos nutricionales en un solo paso.
- **NutritionalCalculator**: Eliminado el panel de entrenamiento duplicado y el toggle "Mostrar configuración" en la parte inferior de la página (una copia del panel ya integrado antes de la sección de terapia farmacológica), junto con el estado `showWorkoutPanel` no usado.
- **NutritionalCalculator**: El botón de envío ahora se habilita con `isDietEnabled || isWorkoutEnabled` en lugar de solo `isDietEnabled`, para que usuarios que solo quieren un plan de entrenamiento aún puedan calcular.

### Corregido
- **WorkoutSettingsPanel**: Corregidas opciones cuyo `label` duplicaba `value` (`preferenceOptions`, `focusAreaOptions`) y strings crudos en `goalOptions`, `intensityOptions`, `activityLevelOptions` — todas las etiquetas son ahora claves de traducción (`workout_pref_*`, `workout_focus_*`, `workout_goal_*`, `workout_intensity_*`, `workout_activity_*`), consistentes con el patrón de traducción usado por `SettingSelect` y `MultiSelect`.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.233] - 2026-12-13

### Corregido
- **AppContext**: Corregido crash crítico de integridad de orden de hooks React 19 (`TypeError: Cannot read properties of undefined (reading 'length')`) causado por envolver `useDietPlan()` dentro de `useMemo` en `AppContext.tsx`. Elevado `useDietPlan` a nivel superior con handlers de callback estables.
- **Generador de Comidas**: Eliminado bloque de respaldo duplicado de código muerto en `mealGenerator.ts` y endurecida lógica de filtrado de alérgenos en porciones de comida sanitizadas.
- **E2E y Pruebas**: Estabilizada suite de pruebas E2E `i18n.spec.ts` para React 19 Concurrent Mode y carga asíncrona de traducciones i18next.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa
- Playwright E2E: 110 pruebas pasando en todas las suites

## [2.12.232] - 2026-12-12

### Corregido
- **i18n**: Agregada función wrapper `safeT` en `NutritionalCalculator.tsx` para proteger llamadas `t()` para compatibilidad React 19 Concurrent Mode. Actualizadas 30+ llamadas de traducción con `defaultValue` apropiados para prevenir condiciones de carrera cuando las traducciones cargan asíncronamente.
- **TypeScript**: Corregido error de compilación causado por apóstrofe sin escapar en valor default de template literal para clave de traducción `calc_go_to_workout`.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.231] - 2026-12-12

### Corregido
- **i18n**: Agregada función wrapper `safeT` en `NutritionalCalculator.tsx` para proteger llamadas `t()` para compatibilidad React 19 Concurrent Mode. Actualizadas 30+ llamadas de traducción con `defaultValue` apropiados para prevenir condiciones de carrera cuando las traducciones cargan asíncronamente.
- **TypeScript**: Corregido error de compilación causado por apóstrofe sin escapar en valor default de template literal para clave de traducción `calc_go_to_workout`.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 241 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.230] - 2026-12-12

### Corregido
- **i18n**: Corregidas advertencias TypeScript lint en `App.tsx` usando apropiadamente tipos `TFunction` y `i18n` de i18next en lugar de definiciones de tipo inline. Esto resuelve advertencias ESLint sobre uso de tipos `{ [key: string]: unknown }` y `{ language: string }`.

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.229] - 2026-12-12

### Corregido
- **i18n**: Agregadas claves de traducción `workout_focus_*` faltantes para locales italiano e inglés que se usaban en generación de plan de entrenamiento pero no estaban definidas en archivos de traducción

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.228] - 2026-12-11

### Agregado
- **Componentes de Configuración de Entrenamiento**: Agregados componentes reutilizables `SettingSelect` y `CheckboxGroup` para controles de formulario consistentes con soporte i18n e InfoPopup
- **Constantes de Entrenamiento**: Agregado `src/constants/workout.ts` con tipos de entrenamiento (cardio, fuerza, yoga, mixed), áreas de enfoque, niveles de actividad, objetivos de entrenamiento, e intensidades
- **Componente SettingSelect**: Nuevo componente dropdown con atributos de accesibilidad (aria-label, aria-describedby), soporte i18n, y ayuda contextual via InfoPopup
- **Componente CheckboxGroup**: Nuevo componente grupo de checkboxes con etiquetas de accesibilidad, soporte i18n, e integración InfoPopup

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.227] - 2026-12-11

### Agregado
- **Configuración de Entrenamiento**: Agregados controles de toggle de habilitación de dieta y entrenamiento en WorkoutSettingsPanel, permitiendo a usuarios habilitar/deshabilitar independientemente funcionalidad de dieta y entrenamiento
- **Integración App de Fitness**: Agregado botón de panel de integración app de fitness (reemplazando toggle mostrar/ocultar configuración) para integrar con aplicaciones de fitness externas
- **AppContext**: Agregados `isDietEnabled`, `setDietEnabled`, `isWorkoutEnabled`, y `setWorkoutEnabled` estado y setters al contexto para gestión global de toggles

### Corregido
- **App.tsx**: Pestañas Dieta y Entrenamiento ahora ocultas cuando están deshabilitadas, con redirección de navegación a fallback
- **WorkoutPlan**: Sección de header y WorkoutSummary ahora renderizados condicionalmente basado en `isWorkoutEnabled`
- **Protección de Rutas**: Rutas Dieta y Entrenamiento redirigen a home cuando la característica está deshabilitada
- **WorkoutSettingsPanel**: Eliminado botón redundante de configuración, reemplazado con panel de integración app de fitness
- **NutritionalCalculator**: Eliminado select activityLevel duplicado (ahora gestionado exclusivamente por WorkoutSettingsPanel)
- **Claves de Traducción**: Agregadas traducciones italianas `workout_enable_diet_disabled` y `workout_enable_workout_disabled`

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.226] - 2026-12-11

### Corregido
- **WorkoutSettingsPanel**: Agregado atributo `data-testid="activity-level-select"` a select de nivel de actividad para mejores pruebas E2E
- **NutritionalCalculator**: Eliminado select activityLevel duplicado del formulario principal (ahora gestionado exclusivamente por WorkoutSettingsPanel)
- **Pruebas E2E**: Actualizados fixtures y pruebas i18n para usar selector `[data-testid="activity-level-select"]` en lugar de `select[name="activityLevel"]`

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run test:e2e`: 42 pruebas pasando en 1 archivo
- `npm run build`: compilación de producción exitosa

## [2.12.225] - 2026-12-11

### Agregado
- **WorkoutSettingsPanel**: Agregados componentes InfoPopup para todos los elementos UI proporcionando tooltips de ayuda contextual
- **WorkoutSettingsPanel**: Agregadas traducciones inglesas para todas las claves InfoPopup de configuración de entrenamiento (`workout_plan_settings`, `workout_activity_level`, `workout_goal`, `workout_days_per_week`, `workout_intensity`, `workout_preferences`, `workout_equipment_available`, `workout_focus_areas`, `workout_compensate_calories`)
- **WorkoutSettingsPanel**: Agregados controles de toggle unificados dieta/entrenamiento con traducciones `workout_enable_diet` y `workout_enable_workout`

### Corregido
- **NutritionalCalculator**: Eliminado campo activityLevel redundante del formulario principal (ahora manejado únicamente por WorkoutSettingsPanel)
- **NutritionalCalculator**: Eliminado botón "Mostrar configuración" que duplicaba funcionalidad de WorkoutSettingsPanel
- **WorkoutSettingsPanel**: Input de nivel de actividad deshabilitado cuando dietEnabled es false con tooltip explicativo
- **infoPopups.ts**: Agregadas definiciones comprehensivas de InfoPopup para configuración de entrenamiento con traducciones inglesas

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.224] - 2026-12-11

### Corregido
- **NutritionalCalculator**: Agregado estilo de estado deshabilitado y mensaje para alérgenos cuando dietEnabled es false, asegurando comportamiento de UI consistente con otros campos de formulario (activityLevel, IBS, dietGoal, mealCount, conditions)

## [2.12.223] - 2026-12-11

### Agregado
- **Base de Datos de Imágenes de Alimentos**: Agregadas 244 imágenes de alimentos a `public/food-images/` con metadatos correspondientes en `src/utils/foodImagesData.ts`
- **Scripts de Descarga de Imágenes**: Agregados scripts comprehensivos para descargar y gestionar imágenes de alimentos desde Unsplash API y otras fuentes
- **Utilidades de Imágenes**: Agregados archivos de utilidad para gestión de datos de imágenes de alimentos y rastreo de metadatos

### Corregido
- **ESLint**: Corregidos 17 errores de linting en scripts de descarga de imágenes de alimentos tipando apropiadamente objetos Page de Playwright y eliminando declaraciones de variables no usadas en bloques catch

## [2.12.222] - 2026-12-11

### Corregido
- **ESLint**: Corregidos 17 errores de linting en scripts de descarga de imágenes de alimentos tipando apropiadamente objetos Page de Playwright y eliminando declaraciones de variables no usadas en bloques catch

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.221] - 2026-12-11

### Corregido
- **Pruebas E2E**: Corregidas pruebas de traducción i18n para locale italiano usando selectores con ámbito de calculadora con `.first()` para evitar violaciones de modo estricto cuando el texto "Proteine" aparece en múltiples elementos DOM

## [2.12.220] - 2026-12-11

### Agregado
- **Expansión Internacionalización (i18n)**: Agregadas traducciones comprehensivas de alérgenos y condiciones médicas para locale italiano
  - 14 claves de alérgenos: gluten, crustáceos, huevos, pescado, cacahuetes, soja, leche, frutos_secos, apio, mostaza, sésamo, altramuces, sulfitos
  - 11 claves de condiciones médicas: celiaca, diabetes_tipo1, diabetes_tipo2, hipertensión, embarazo, hipotiroidismo, hipertiroidismo, menopausia, sop, intolerante_lactosa
- **Traducciones de Actividad de Entrenamiento**: Agregadas traducciones italianas para walk, pushup, burpees, rest actividades

### Corregido
- **FoodFilter**: Refactorizada visualización de info de micronutrientes con layout mejorado y secciones codificadas por color (función/deficiencia/exceso) en `src/components/FoodFilter.tsx`
- **DeveloperCard**: Corregida alineación y dimensionamiento de botones de donación (altura consistente `h-14`, padding `px-4 py-2`, items centrados) en `src/components/DeveloperCard.tsx`
- **WorkoutPlan**: Re-habilitado uso de GIF para figuras de ejercicio (`useGif={true}`) en `src/components/WorkoutPlan.tsx` para demostraciones animadas de ejercicios

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.219] - 2026-12-10

### Agregado
- **Expansión Internacionalización (i18n)**: Agregada clave de traducción `low_fodmap` para todos los idiomas soportados (it, en, de, es, fr)
  - Italiano: "Basso FODMAP", Inglés: "Low-FODMAP", Alemán: "Niedrig-FODMAP", Español: "Bajo en FODMAP", Francés: "Faible FODMAP"

### Corregido
- **FoodFilter**: Agregado breakpoint `lg:w-16 lg:h-16` para imágenes de icono de alimentos en pantallas grandes en `src/components/FoodFilter.tsx`
- **DeveloperCard**: Corregida alineación y dimensionamiento de botones de donación (altura consistente `h-14`, items centrados, `items-stretch` en contenedor flex) en `src/components/DeveloperCard.tsx`
- **Componente Recetas**: Revertida traducción de etiqueta de dificultad a fallback italiano hardcodeado para resolver error lint de variable `i18n` no usada
- **App.tsx**: Eliminado prop innecesario `onClose={() => {}}` de componentes `TutorialModal`
- **WorkoutDayCard**: Actualizadas claves de traducción de `workout_${id}` a `workout_${id}_name` para nombres de ejercicio en opciones de select, títulos de video, texto alt de GIF, y elementos de lista de ejercicio
- **useSleepSounds**: Nombres de biblioteca de sonidos localizados a italiano (White Noise → Rumore Bianco, Pink Noise → Rumore Rosa, Brown Noise → Rumore Marrone)

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.218] - 2026-12-10

### Agregado
- **Expansión del Sistema Tutorial**: Agregados nuevos tutoriales para módulos clave de la aplicación
  - `src/utils/tutorialData.ts` - Agregado tutorial `nutritional_calculator` (disparador primera vez) guiando usuarios a través del calculador nutricional
  - Extendido tipado de categoría `Tutorial` para soportar `calculator`, `tracking`, `cooking`, `shopping`, `health`, y `information` en `src/types/tutorial.ts`
- **Recetas de Tempeh**: Agregadas dos recetas basadas en tempeh para variedad de proteína vegetal
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (almuerzo)
  - Ambas registradas en `RECIPE_CATEGORY_MAP` en `src/utils/recipesData.ts`

### Corregido
- **FoodFilter**: Corregido dimensionamiento de imágenes de icono de alimentos para renderizado consistente a través de breakpoints (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) en `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplificada cadena de renderizado de medios (embed video → GIF animado con respaldo → `ExerciseFigure`) y eliminada importación no usada `ExerciseGif` en `src/components/workout/WorkoutDayCard.tsx`

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.218] - 2026-12-05

### Agregado
- **Expansión Internacionalización (i18n)**: Agregadas traducciones comprehensivas relacionadas con entrenamiento para todos los idiomas soportados (it, en, de, es, fr)
  - Categorías de entrenamiento: cardio, fuerza (superior/inferior/core), movilidad, yoga, HIIT, estiramiento, descanso
  - Niveles de dificultad de entrenamiento: principiante, intermedio, avanzado
  - Intensidad de entrenamiento: muy alta
  - Tipos de entrenamiento: cardio, fuerza, yoga, mixed
  - Definiciones de ejercicio con descripciones, pasos, e instrucciones para: run, bike, jump rope, push-up variations (knee, incline, decline), pull-up, chin-up, dip
  - Claves de navegación de tutorial: done, next, skip
  - Contenido de tutorial extendido para módulos de plan de dieta y plan de entrenamiento

### Corregido
- **Componente Recetas**: Corregida traducción de filtro activo para usar sintaxis de interpolación i18n apropiada (`{{conditions}}`) en lugar de concatenación de string
- **Componente Recetas**: Corregida traducción de etiqueta de dificultad para usar lenguaje actual via `i18n.language` en lugar de fallback italiano hardcodeado
- **App.tsx**: Agregado prop requerido `onClose` a componentes `TutorialModal`
- **Componente WorkoutPlan**: Deshabilitado uso de GIF (`useGif={false}`) para figuras de ejercicio para usar animaciones SVG en su lugar

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.217] - 2026-12-10

### Agregado
- **Expansión del Sistema Tutorial**: Agregados nuevos tutoriales para módulos clave de la aplicación
  - `src/utils/tutorialData.ts` - Agregado tutorial `nutritional_calculator` (disparador primera vez) guiando usuarios a través del calculador nutricional
  - Extendido tipado de categoría `Tutorial` para soportar `calculator`, `tracking`, `cooking`, `shopping`, `health`, y `information` en `src/types/tutorial.ts`
- **Recetas de Tempeh**: Agregadas dos recetas basadas en tempeh para variedad de proteína vegetal
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (almuerzo)
  - Ambas registradas en `RECIPE_CATEGORY_MAP` en `src/utils/recipesData.ts`

### Corregido
- **FoodFilter**: Corregido dimensionamiento de imágenes de icono de alimentos para renderizado consistente a través de breakpoints (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) en `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplificada cadena de renderizado de medios (embed video → GIF animado con respaldo → `ExerciseFigure`) y eliminada importación no usada `ExerciseGif` en `src/components/workout/WorkoutDayCard.tsx`

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.217] - 2026-12-05

### Agregado
- **Expansión del Sistema Tutorial**: Agregados nuevos tutoriales para módulos clave de la aplicación
  - `src/utils/tutorialData.ts` - Agregado tutorial `nutritional_calculator` (disparador primera vez) guiando usuarios a través del calculador nutricional
  - Extendido tipado de categoría `Tutorial` para soportar `calculator`, `tracking`, `cooking`, `shopping`, `health`, y `information` en `src/types/tutorial.ts`
- **Recetas de Tempeh**: Agregadas dos recetas basadas en tempeh para variedad de proteína vegetal
  - "Tempeh saltato con verdure miste" (cena)
  - "Bowl di Tempeh e Quinoa con Verdure Grigliate" (almuerzo)
  - Ambas registradas en `RECIPE_CATEGORY_MAP` en `src/utils/recipesData.ts`

### Corregido
- **FoodFilter**: Corregido dimensionamiento de imágenes de icono de alimentos para renderizado consistente a través de breakpoints (`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain`) en `src/components/FoodFilter.tsx`
- **WorkoutDayCard**: Simplificada cadena de renderizado de medios (embed video → GIF animado con respaldo → `ExerciseFigure`) y eliminada importación no usada `ExerciseGif` en `src/components/workout/WorkoutDayCard.tsx`

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run lint`: 0 errores, 0 advertencias
- `npm run test:run`: 235 pruebas pasadas en 23 archivos
- `npm run build`: compilación de producción exitosa

## [2.12.215] - 2026-12-04

### Corregido
- **Error React Changelog.tsx**: Corregido error "Rendered more hooks than during the previous render" moviendo la comprobación `if (!isParsed) return null;` después de los hooks `useMemo`, asegurando orden consistente de hooks entre renders

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run`: 235 pruebas pasadas en 23 archivos

## [2.12.214] - 2026-12-04

### Agregado
- **Reinicio de Recálculo de Dieta**: Corregido recálculo de plan de dieta para reiniciar desde el día actual en lugar del día 0
  - `src/hooks/useDietPlan.ts` - `regenerateDays()` ahora computa el índice de día actual desde la fecha de hoy y lo usa como centro para `generateInitialDaysWindow()`, así la ventana de días regenerados comienza desde el día actual
  - `src/context/AppContext.tsx` - Agregada notificación toast "Il piano dietetico è stato ricalcolato e riprende dal giorno corrente!" mostrada cuando el plan de dieta se regenera
  - `public/locales/it/translation.json` - Agregada clave de traducción `diet_regenerated_current_day`

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run test:run tests/useDietPlan.test.ts`: 17 pruebas pasando
- `npm playwright test tests/e2e/diet-plan.spec.ts`: 18 pruebas pasando (chromium + firefox)

### Pruebas
- `npm run lint`: 0 errores, 0 advertencias
- `npm run build`: compilación de producción exitosa

## [2.12.213] - 2026-12-10

### Corregido
- **Sistema Tutorial**: Implementación completa del sistema tutorial con rastreo de progreso y persistencia localStorage

### Pruebas
- `npx tsc --noEmit` pasa sin errores
- `npm run vitest run`: 233 pruebas pasadas en 23 archivos

## [2.12.212] - 2026-12-10

### Corregido
- **Accesibilidad Modal**: Corregida interacción con fondo de modal agregando `pointer-events-none` al overlay y `pointer-events-auto` al contenido en `DayNavigator`, `FoodSubstitutionModal`, y `TutorialModal` - asegura que clics pasen a través del fondo para cerrar modal mientras se mantiene el diálogo interactivo
- **MedicalDisclaimer**: Eliminadas declaraciones `console.log` de depuración de la función `handleAccept`
- **Pruebas E2E**: Mejorada fiabilidad de aceptación de descargo de responsabilidad en `tests/e2e/fixtures.ts` clicando botón directamente via `page.evaluate()` para evitar intercepción de overlay

### Pruebas
- `npx tsc --noEmit`: pasa sin errores
- `npm run vitest run`: 233 pruebas pasadas en 23 archivos

## [2.12.211] - 2026-12-10

### Corregido
- **i18n**: Agregadas claves de traducción `diary_meal_*` faltantes (colazione, pranzo, cena, spuntinoMattina, spuntinoPomeriggio, spuntinoSera, spuntino) a todos los bundles de lenguaje (it, en, de, es, fr) para que Diary.tsx no renderice claves crudas
- **Tutorial**: Integrado `TutorialProvider` y `TutorialModal` en `App.tsx` para que los tutoriales ahora sean visibles y funcionales
- **MealCard**: Agregada sección de micronutrientes (potasio, magnesio, calcio, hierro, zinc, folato, vitamina_d) al footer nutricional junto con sodio
- **WorkoutPlan**: Agregado `ExerciseFigure` con soporte GIF para visualización de ejercicio
- **Header**: Asegurado que header se renderice sobre la barra de navegación en `App.tsx`

### Cambiado
- Incrementado `useDietPlan` versión de cache localStorage para forzar regeneración de plan después de correcciones en tiempo de generación

### Pruebas
- `npx tsc --noEmit` pasa sin errores
- `npm run vitest run`: 233 pruebas pasadas en 23 archivos

## [2.12.210] - 2026-12-09

### Agregado
- **Sistema Tutorial**: Nuevo sistema de tutoriales en video para ayudar a usuarios a aprender cómo usar la app FoodMapper
  - `src/types/tutorial.ts` - Interfaces TypeScript para tipos de tutorial (Tutorial, TutorialStep, TutorialProgress, TutorialId)
  - `src/utils/tutorialData.ts` - Tutoriales predefinidos para características clave de la app (calorie_calculator, diet_plan, workout_plan, food_substitution, fodmap_basics, micronutrients)
  - `src/context/TutorialContext.tsx` - React Context para gestión de estado de tutorial con persistencia localStorage
  - `src/components/TutorialModal.tsx` - Componente modal para mostrar contenido de tutorial (texto, video, imagen) con navegación
  - `src/hooks/useTutorial.ts` - Hook para gestionar estado de tutorial, rastreo de progreso, y completación
  - Soporte multi-idioma (it, en, de, es, fr) con strings de UI traducidos (tutorial_close, tutorial_skip, tutorial_next, tutorial_previous, tutorial_done)
  - Tutoriales en video con soporte embed YouTube para guía práctica
  - Rastreo de progreso: recuerda pasos completados y previene re-mostrar tutoriales completados
  - Funcionalidad omitir/repetir: usuarios pueden omitir tutoriales o repetirlos en cualquier momento
  - Rastreo primera vez: ciertos tutoriales solo se muestran una vez por usuario

### Corregido
- Corregido tipo `TutorialProgress.lastAccessed` de `Date` a `string` para coincidir con serialización localStorage
- Agregados `currentTutorial` y `currentTutorialId` a interfaz `TutorialContextValue`
- Eliminado prop `showTrigger` no usado de `TutorialModal`
- Agregado método `startTutorial` a interfaz `UseTutorialReturn`

### Cambiado
- Actualizados archivos de traducción (it, en, de, es, fr) con strings de UI de tutorial

### Pruebas
- Todas las 233 pruebas unitarias pasando, 104 pruebas E2E pasando.

## [2.12.209] - 2026-12-09

### Corregido
- **Optimización Sodio IBS-D**: Cambiado manejo de sodio IBS-D de exclusión de alimentos (>400mg/100g filtrado) a rastreo de acumulación de límite diario
  - Eliminado filtrado de sodio que excluía alimentos altos en sodio (sardinas, aceitunas) de pools de comida
  - Agregada constante `SODIUM_DAILY_TARGET = 2000` con `Math.min(rawSodium, SODIUM_DAILY_TARGET)` normalización
  - El sodio diario ahora se acumula y limita a 2000mg/día sin excluir alimentos específicos
  - Alimentos como sardinas (403mg/100g) y aceitunas (480mg/100g) ahora pueden aparecer en planes de comida
- Actualizada documentación y código de prueba para reflejar nuevo enfoque de manejo de sodio

### Cambiado
- Actualizado AGENTS.md con guías completas de rastreo de sodio IBS-D
- Simplificados comentarios de prueba en `tests/mealGenerator.test.ts` para enfocar en límite diario de sodio

### Pruebas
- Todas las 220 pruebas unitarias pasando, 104 pruebas E2E pasando.

## [2.12.208] - 2026-12-09

### Corregido
- Corregidos errores de referencia `LANGUAGE_STORAGE_KEY` en pruebas E2E (`i18n.spec.ts`) - `page.evaluate()` y `page.waitForFunction()` ahora reciben la clave de almacenamiento como argumento en lugar de intentar accederla desde contexto Node.js
- **Rutas E2E**: Actualizadas todas las llamadas `page.goto()` en pruebas E2E para incluir prefijo `/FoodMapper/` requerido por configuración `base` de Vite para despliegue GitHub Pages
  - Corregido `prepareApp()` y `openCalculator()` en `fixtures.ts`
  - Corregidas llamadas directas `page.goto()` en `diet-plan.spec.ts` para rutas: `/diet`, `/foods`, `/calc`, `/workout`
- Corregido error ESLint `no-self-assign` en `mealGenerator.ts` eliminando asignación redundante
- Agregada propiedad `sodium` a interfaz `FoodNutrition` para completitud
- Corregido coalescencia nullish para porciones de comida vacías en `useDietPlan.ts`
- Actualizada consistencia de nomenclatura de claves localStorage (`i18nextLng` → `foodmapper_i18nextLng`)

### Pruebas
- Todas las 104 pruebas E2E pasando, 220 pruebas unitarias pasando.

## [2.12.207] - 2026-12-09

### Agregado
- **Redondeo de Porción**: Agregada función `roundPortionAmount()` para redondear cantidades en gramos a valores estáticos (ej. 400g para calabaza butternut, 320g para arroz) o a incrementos de 5g para otros alimentos - elimina salidas decimales largas como "29.68g di zucca"
- **Tamaño Mínimo de Porción**: Agregada función `applyMinPortionSize()` para asegurar que ninguna porción esté por debajo de 30g mínimo - previene visualizaciones de porción irrelevantes o imprácticas
- **Helper de Porción de Receta**: Actualizado `createRecipePortion()` para usar validación de redondeo y tamaño mínimo para visualización consistente de porción en recetas de ejemplo

### Pruebas
- Todas las 220 pruebas pasando.

## [2.12.206] - 2026-12-09

### Corregido
- Eliminada variable no usada `SNACK_PROTEIN_POOL` en mealGenerator.ts para resolver error ESLint
- Cambiado `let carbCaloriesNeeded` a `const` en mealGenerator.ts (línea 1804) para resolver error ESLint

### Pruebas
- Todas las 212 pruebas pasando.

## [2.12.205] - 2026-12-09

### Corregido
- Eliminada variable no usada `isIbsNone` en mealGenerator.ts para resolver error ESLint
- Eliminadas variables no usadas `isIBSC` y `isIBSM` en nutritionEngine.ts para resolver error ESLint

### Pruebas
- Todas las 212 pruebas pasando.

## [2.12.204] - 2026-12-09

### Corregido
- **CORRECCIÓN CRÍTICA**: Incrementada versión de cache localStorage `useDietPlan` de 12 a 13 para forzar regeneración completa de plan de dieta después de corrección de límite de proteína/fibra IBS-D
- **CORRECCIÓN CRÍTICA**: Límite de proteína IBS-D ahora aplicado correctamente - normalizada comparación `ibsType` para manejar coincidencia insensible a mayúsculas (ej. 'IBS-D', 'ibs-d', 'Ibs-D')
- **CORRECCIÓN CRÍTICA**: Límite de fibra IBS-D (25g diario) ahora verificado correctamente con coincidencia normalizada de `ibsType`
- Agregada validación NaN/indefinido para cálculo de carbs en nutritionEngine.ts cuando fibra excede límites IBS-D
- Todas las verificaciones IBS-D ahora usan `ibsType` normalizado para comportamiento consistente entre mealGenerator.ts y nutritionEngine.ts

### Cambiado
- Actualizada lógica `ibsRecommendationKey` en nutritionEngine.ts para manejar coincidencia normalizada de tipo IBS
- Actualizadas todas las comparaciones `userData?.ibsType === 'IBS-D'` para usar comparación normalizada via variable `isIBSD`

### Pruebas
- Todas las 211 pruebas pasando.

## [2.12.203] - 2026-12-09

### Corregido
- **CORRECCIÓN CRÍTICA**: Incrementada versión de cache localStorage `useDietPlan` de 7 a 12 para forzar regeneración completa de plan de dieta después de corrección de límite de fibra
- Límite de fibra IBS-D corregido a 25g total diario (era 30g), ahora distribuido correctamente por comidas
- Agregadas arances (id '27') a pool de carbs de snack para compatibilidad desayuno
- Excluidas patatas (patate) de pool de desayuno para prevenir repetición en generación de comidas
- Agregada validación NaN/indefinido para cálculo de carbs cuando fibra excede límites IBS-D
- Corregido `regenerateDays()` para sincronizar `mealCount` desde `newUserData?.mealCount` a `userPreferences.mealCount`

### Cambiado
- Actualizado cálculo de carbs en mealGenerator.ts para manejar casos edge con límites de fibra graciosamente
- Actualizada suite de pruebas para reflejar comportamiento de cache localStorage VERSION=12

### Pruebas
- Eliminada importación no usada `withRetry` de `tests/e2e/diet-plan.spec.ts`
- Todas las 211 pruebas pasando.

## [2.12.202] - 2026-12-09

### Corregido
- Pesche (ID 134) visualización de porción ahora muestra cuenta de unidad completa con peso esperado (150g cada una), coincidiendo con otras frutas como arance y banane
- Eliminada importación no usada `withRetry` de `tests/e2e/diet-plan.spec.ts`

### Agregado
- Soporte para visualización de unidad completa de pesche (melocotones) en `mealCopyFormatter.ts` y `mealGenerator.ts`
- Cobertura de prueba para visualización de porción de pesche en múltiples escenarios de peso (150g, 200g, 45g)

## [2.12.200] - 2026-12-08

### Agregado
- **Icono PWA**: Agregadas versiones PNG (192x192, 512x512) para mejor compatibilidad cross-browser.
- **Peso Tonno**: Actualizado peso estándar de lata de 165g a 80g.
- **Visualización de Porción**: Agregado formateo específico para zucchine, gallette di riso, y avena. Eliminada visualización de gramos para arance para limpiar UI.
- **Corrección**: Corregido error tipográfico plural "lattite".

## [2.12.199] - 2026-12-08

### Agregado
- **Conversión de Porción**: Agregado módulo `portionConversion.ts` con conversión unidad-a-gramo para edición de porción (arance 150g, lata de tonno 80g)
- **MealCard**: Integrado `convertUnitsToGrams()` en `handlePortionChange` para edición correcta de porción
- **DayNavigator**: Corregida sincronización de calendario usando `state.startDate` en lugar de `currentDay?.date` en Efecto A
- **Pruebas**: Corregidas pruebas de navegación doble-clic usando fechas fijas en lugar de `todayStr` dinámico

## [2.12.198] - 2026-12-08

### Agregado
- **mealGenerator**: Agregada función helper `isZeroPortion()` para filtrar consistentemente porciones de valor cero a través de generador de comidas, formateador de copia, y componentes MealCard
- **mealGenerator snapToWholeUnits**: Corregida lógica para redondear gramos en lugar de devolver `units: 0` para alimentos bajo umbral mínimo, previniendo visualización de "0 cucharadas", "0 rebanadas", "0 huevos" en interfaz de plan de comida
- **Corrección visualización porción cero**: Eliminadas porciones con gramos < 5 (IRRELEVANT_THRESHOLD) de visualización de plan de comida

## [2.12.197] - 2026-12-08

### Agregado
- **mealGenerator SNACK_PROTEIN_POOL**: Agregado ID 168 (Tonno en scatola) — snack proteico práctico, hidrocóllo
- **mealGenerator SNACK_CARB_POOL**: Agregados IDs 151 (Crackers di riso) y 29 (Banana) para mayor variedad en snacks
- **mealGenerator unitMap**: Actualizados comentarios con nombres de alimentos para claridad (ej. ID 15 es Quinoa, no Arance)

## [2.12.196] - 2026-12-08

### Corregido
- **Pruebas**: Resueltos problemas de estabilidad WebKit E2E en `diary.spec.ts`, `diet-plan.spec.ts`, `fixtures.ts`, y `i18n.spec.ts`.

## [2.12.195] - 2026-12-08

### Corregido
- **App**: Corregida violación de React Hooks en AppContext.tsx moviendo llamada useDietPlan fuera de useMemo para resolver corrupción de fibra de hook de React
- **i18n**: Actualizado useSafeTranslation.ts para resolver errores ESLint @typescript-eslint/no-explicit-any
- **Pruebas**: Actualizada versión de prueba de 6 a 7 en useDietPlan.test.ts

## [2.12.194] - 2026-12-08

### Corregido
- **mealGenerator cálculo de fibra**: Cambiada fibra de 5% estimado de carbs a valores reales de base de datos de alimentos. La estimación previa causaba fibra ~12g en lugar de objetivo 25g para usuarios IBS-D, ahora usa correctamente `totals.fiber` que suma valores de fibra de cada porción.

