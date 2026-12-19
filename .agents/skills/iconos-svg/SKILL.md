---
name: iconos-svg
description: Uso de iconos en frontend-colegio sin instalar paquetes (componente Icono con SVG estilo Lucide). Usar cuando una pantalla necesite iconos.
---
# Iconos

- No instalar librerías. Crear `src/app/shared/icono/icono.ts`: componente standalone `<app-icono nombre="usuario" [tamano]="20" />` que pinta un `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">` con los `path` de un mapa `Record<string, string>`.
- Trazos estilo **Lucide** (https://lucide.dev, licencia ISC: se pueden copiar los paths). Mapa inicial: `usuario`, `candado`, `ojo`, `ojo-cerrado`, `calendario`, `birrete` (graduation-cap), `libro`, `documento` (id-card), `escuela`, `check`, `alerta`, `flecha-derecha`, `flecha-izquierda`, `salir`, `menu`, `inicio`, `cursos`, `notas`.
- El color lo hereda de `currentColor`; tamaño por input.
- Iconos decorativos: `aria-hidden="true"`. Botón solo-icono: `aria-label` obligatorio.
- Dentro de inputs: icono a la izquierda (`position:absolute` dentro de un contenedor relativo, input con `padding-left: 40px`).
- Iconos de sección dentro de un cuadrado redondeado de color suave (primario 10%, 40×40px).
