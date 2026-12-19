# Spec: selector de Año lectivo + modal "Nuevo año" (frontend)

Proyecto: C:\Users\CRISTHIAN\Desktop\api-colegio\frontend-colegio (Angular 22: standalone, signals, OnPush, archivos sin sufijo .component).
Skills a leer: .agents/skills/angular-moderno, angular-forms, angular-http, formularios-ux, frontend-diseno, microinteracciones (SKILL.md de cada una).

## Objetivo
En el paso 1 de matrícula (matricula.html ~líneas 82-106, bloque `.campo-anio-inline`) hoy hay un control numérico [-] 2026 [+].
Reemplazarlo por:
1. Un selector con la LISTA de años que viene del backend (GET /api/anio).
2. Al lado, un botón de icono "+" (aria-label "Nuevo año lectivo") que abre un MODAL para crear un año (POST /api/anio). Al crear con éxito: toast de éxito, recargar la lista, seleccionar automáticamente el año creado y cerrar el modal.

## Contrato del backend (exacto, no cambiar)
- GET  http://localhost:5148/api/anio  -> 200 JSON: `[{ "anioPeriodo": 2026 }, ...]` (ordenado ascendente).
- POST http://localhost:5148/api/anio  body JSON:
  `{ "anio": 2027, "nombreAnio": "Año de ...", "inicio": "2027-03-01", "fin": "2027-12-20" }`
  (inicio/fin son DateOnly: string "YYYY-MM-DD", tal cual da un input type="date").
  Respuesta: 200 con TEXTO PLANO (no JSON), ej. `2027Año de ...`. => usar `{ responseType: 'text' }`.
- El formulario de matrícula sigue enviando `anio` como el NÚMERO del periodo (ej. 2026). No cambia matriculaRequest.

## Archivos
- src/app/services/api.ts: interfaces `AnioResponse { anioPeriodo: number }`, `AnioRequest { anio: number; nombreAnio: string; inicio: string; fin: string }`; métodos `anios(): Observable<AnioResponse[]>` y `crearAnio(body: AnioRequest): Observable<string>` (responseType 'text'). Mismo estilo que `niveles()`.
- NUEVO componente src/app/pages/matricula/anio-modal/anio-modal.ts (+ .html + .css): modal accesible.
  - Inputs: `aniosExistentes: number[]` (input()). Outputs: `creado: number` (output(), emite el periodo creado), `cerrar` (output()).
  - Form reactivo: anio (required, entero 2000-2100, no repetido en aniosExistentes -> error "Ese año ya existe"), nombreAnio (required, máx 120), inicio (required, date), fin (required, date, debe ser > inicio -> error "La fecha de fin debe ser posterior al inicio"). Por defecto: anio = (máximo existente + 1) o año actual; inicio/fin vacíos.
  - Al enviar: llama api.crearAnio; botón con estado "Guardando..." deshabilitado; error del backend se muestra en el modal con mensajeError() de src/app/shared/errores.ts y toast de error.
  - Accesibilidad: role="dialog", aria-modal="true", aria-labelledby al título; cerrar con Esc, con botón X y clic en el fondo; foco al primer input al abrir y volver al botón "+" al cerrar.
  - Estilo: MISMO lenguaje visual del paso 1/paso 2 (etiquetas en mayúsculas pequeñas como los legend, inputs con el estilo de .paso-estudiante, botones .btn-primario / .btn-secundario existentes, radio 12px, sombra var(--sombra-lg o md), fondo overlay rgb(15 30 61 / 0.45)). Sin colores nuevos: usar variables existentes. Animación de entrada suave (respetar prefers-reduced-motion).
- src/app/pages/matricula/matricula.ts:
  - `anios = signal<AnioResponse[]>([])` cargados al iniciar (api.anios()), con error en signal (como errorNiveles) si falla.
  - Al cargar: si el valor actual de form.anio no está en la lista, seleccionar el año actual (new Date().getFullYear()) si existe, si no el último de la lista.
  - Quitar `ajustarAnio` si ya no se usa. Mantener `anio` como control del form (number, required).
  - `modalAnioAbierto = signal(false)`; `alCrearAnio(periodo)` recarga la lista y hace form.controls.anio.setValue(periodo).
  - En iniciarNuevaMatricula (línea ~210) no forzar 2026: usar el año seleccionado por defecto.
- src/app/pages/matricula/matricula.html: reemplazar el bloque .campo-anio-inline por: label "Año lectivo" + `<select formControlName="anio">` con `@for` de anios (`[ngValue]`/`[value]` numérico, texto = anioPeriodo) + botón icono "+" que abre el modal. Si la lista está vacía: mostrar "Sin años" y el botón "+" destacado. Si falla la carga: texto de error corto. Renderizar `<app-anio-modal>` con @if (modalAnioAbierto()).
- Estilos del select: mismo look que los inputs del paso 2 (alto ~40px, radio 8px, borde 1.5px var(--borde), hover/foco iguales). El botón "+" con el estilo del actual .btn-step. Estilos compartidos en src/styles.css (matricula.css tiene budget 4 kB).

## No tocar
Backend, login, shell, carnet-preview, matricula-exito, pasos 2 y 3. No romper los 9 formControlName ni elegirNivel/elegirGrado/siguientePaso/enviar/iniciarNuevaMatricula. No agregar dependencias.

## Verificación
`npx ng build` con 0 errores y 0 advertencias (budget CSS 4 kB por componente). Sin scroll en 1528x682 en el paso 1. No hacer commit.
Al terminar: lista de archivos cambiados, una línea por cambio.
