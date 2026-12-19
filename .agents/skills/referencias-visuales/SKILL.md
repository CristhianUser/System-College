---
name: referencias-visuales
description: Páginas de inspiración visual (Pinterest, Figma Community, Dribbble, etc.) y cómo usarlas como plantilla para pantallas de frontend-colegio. Usar antes de diseñar una pantalla nueva.
---
# Referencias visuales

## Dónde buscar (términos de búsqueda en inglés dan más resultados)
| Sitio | Para qué | Búsqueda sugerida |
|---|---|---|
| Pinterest — https://www.pinterest.com/search/pins/?q=school%20dashboard%20ui | Ideas rápidas de estilo | "school dashboard ui", "lms dashboard", "student portal ui", "login page ui" |
| Figma Community — https://www.figma.com/community | Plantillas/kits completos (gratis) | "LMS dashboard", "school management", "education dashboard" |
| Dribbble — https://dribbble.com/search/lms-dashboard | Pantallas pulidas | "lms dashboard", "e-learning", "grades table" |
| Behance — https://www.behance.net/search/projects?search=school%20management%20system | Casos completos con flujo | "school management system" |
| Mobbin — https://mobbin.com | Pantallas reales de apps (login, tablas, formularios) | "Login", "Onboarding", "Table" |
| UI Patterns / Refactoring UI — https://ui-patterns.com , https://www.refactoringui.com | Patrones y por qué funcionan | — |
| Tailwind UI ejemplos libres / Flowbite — https://flowbite.com/blocks/ | Bloques de layout para copiar la estructura | "dashboard", "sign in", "table" |
| Google Classroom / Moodle / Canvas | Referencia de producto real del rubro | — |

## Cómo usarlas como plantilla
1. Elegir 1–2 referencias por pantalla y anotar su **estructura**: dónde va el menú, la cabecera, tarjetas, tabla, acciones.
2. Reproducir la estructura con nuestros tokens de `frontend-diseno` (colores, radio, espaciado), no los de la referencia.
3. No copiar logos, marcas, ilustraciones ni textos ajenos; tomar la disposición y el patrón, no los assets.
4. Si no puedes abrir la web, usa estos patrones base del rubro:
   - **Login**: tarjeta centrada (máx. 400px), logo/nombre del colegio arriba, usuario + contraseña, botón ancho, mensaje de error bajo el botón; en escritorio, panel izquierdo con imagen/color y formulario a la derecha.
   - **Panel alumno**: menú lateral (Inicio, Mis cursos, Evaluaciones, Notas) + grilla de tarjetas de curso (nombre, profesor, sección, color por curso).
   - **Curso (profesor)**: pestañas Clases / Materiales / Evaluaciones / Notas; lista de clases ordenadas con botón "Agregar".
   - **Notas**: tabla alumnos × evaluaciones, celda editable, promedio al final, guardado con aviso.
   - **Matrícula (admin)**: formulario por secciones (Año y sección / Datos del estudiante) y resumen al confirmar.
5. Indicar en tu respuesta qué referencia usaste (enlace) o qué patrón base aplicaste.
