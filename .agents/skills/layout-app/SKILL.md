---
name: layout-app
description: Estructura general (shell) de frontend-colegio: menú lateral, cabecera, contenido, login a pantalla completa. Usar al crear la navegación o pantallas privadas.
---
# Layout de la aplicación

- **Login a pantalla completa**, sin la barra de navegación: mitad izquierda con `--degradado`, ilustración SVG y frase del colegio; mitad derecha con el formulario (en móvil solo el formulario sobre fondo con degradado suave).
- **Zona privada (shell)**: componente `src/app/layout/shell` con:
  - Sidebar fijo de 260px (fondo oscuro `#1e1b4b` o blanco con borde), logo arriba, enlaces con icono y `routerLinkActive` (fondo primario 10% + barra izquierda de color), usuario y "Cerrar sesión" abajo.
  - Cabecera superior: título de la página / breadcrumb, buscador y avatar.
  - Contenido con `max-width: 1200px`, padding 32px.
  - Móvil: sidebar oculto, botón menú (hamburguesa) que lo abre como panel deslizante con fondo oscurecido.
- Rutas: `login` fuera del shell; el resto como `children` del shell en `app.routes.ts`.
- `app.html` queda solo con `<router-outlet />` cuando exista el shell.
