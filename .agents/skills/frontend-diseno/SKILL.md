---
name: frontend-diseno
description: Sistema visual de frontend-colegio (colores, tipografía, espaciado, layout, responsive, accesibilidad). Usar al crear o estilizar cualquier pantalla.
---
# Diseño visual de frontend-colegio

## Tokens (definir en `src/styles.css` como variables CSS y usar SOLO estas)
```css
:root {
  --color-primario: #2563eb;  --color-primario-hover: #1d4ed8;
  --color-fondo: #f8fafc;     --color-superficie: #ffffff;
  --color-texto: #0f172a;     --color-texto-suave: #64748b;
  --color-borde: #e2e8f0;     --color-error: #dc2626;  --color-exito: #16a34a;
  --radio: 8px;  --sombra: 0 1px 3px rgb(0 0 0 / .08);
  --esp-1: 4px; --esp-2: 8px; --esp-3: 12px; --esp-4: 16px; --esp-6: 24px; --esp-8: 32px;
  --fuente: system-ui, "Segoe UI", Roboto, sans-serif;
}
```
## Reglas
- Nada de colores ni tamaños sueltos en componentes: usar las variables.
- Layout con **flex** y **grid**; nada de `position:absolute` para maquetar.
- Mobile first: base para celular, `@media (min-width: 768px)` para escritorio. El menú lateral pasa a menú superior/colapsable en móvil.
- Patrones del sistema: tarjetas (`superficie + borde + radio + sombra`) para cursos; tablas con cabecera fija para notas; formularios en una columna, máx. 480px.
- Estados siempre visibles: cargando (texto o skeleton), vacío ("Aún no tienes cursos"), error, éxito.
- Accesibilidad: contraste AA, `:focus-visible` con contorno visible, botones reales `<button>` (no `div` clicables), `alt` en imágenes, tamaño táctil ≥ 40px.
- Estilos del componente en su `.css`; globales solo en `styles.css`.
- Sin librerías de UI nuevas salvo que Claude/usuario lo aprueben.
- Para inspiración ver la skill `referencias-visuales`.
- La paleta y tipografía definitivas están en `ui-atractiva` (tiene prioridad sobre los tokens de arriba). Ver también `microinteracciones`, `iconos-svg`, `formularios-ux`, `layout-app`.
