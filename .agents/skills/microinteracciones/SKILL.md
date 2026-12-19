---
name: microinteracciones
description: Animaciones y feedback (hover, foco, carga, éxito, entrada de elementos, toasts) en frontend-colegio con CSS puro. Usar al crear botones, formularios, listas o mensajes.
---
# Microinteracciones (CSS, sin librerías)

## Reglas
- Duraciones: 150ms (hover/color), 250ms (aparecer), 400ms máx. Curva `cubic-bezier(.2,.8,.2,1)`. Variables `--rapido`, `--normal`.
- Botones: hover sube `translateY(-1px)` + más sombra; active `scale(.98)`; disabled con opacidad .6 y `cursor:not-allowed`.
- Botón cargando: spinner CSS (borde circular girando con `@keyframes girar`) + texto "Guardando…"; mantener el ancho.
- Inputs: transición de borde y `box-shadow: 0 0 0 4px rgb(79 70 229/.15)` en `:focus-visible`; borde verde con icono check cuando `valid && touched`, rojo + leve `@keyframes sacudir` cuando inválido al enviar.
- Tarjetas clicables: hover eleva (sombra-md→lg) y borde primario.
- Entrada de vistas y resultados: `@keyframes aparecer { from {opacity:0; transform: translateY(8px)} }`, escalonado con `animation-delay` en listas.
- Éxito: tarjeta con check animado (SVG con `stroke-dasharray` que se dibuja) y opcional confeti CSS ligero (≤ 12 piezas).
- Errores de servidor: **toast** en esquina superior derecha (servicio `Toast` con signal de lista en `src/app/shared/toast/`), se cierra solo a los 4s, `role="status"`.
- Cargando datos: skeleton (bloques grises con brillo `linear-gradient` animado), no pantallas en blanco.
- Siempre respetar accesibilidad:
  `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; } }`
- No animar `width/height/top/left`; solo `transform` y `opacity`.
