---
name: ui-atractiva
description: Cómo pasar de una interfaz "correcta pero básica" a una atractiva y con personalidad en frontend-colegio (jerarquía, color, profundidad, tipografía, ilustración). Usar en toda pantalla visible al usuario.
---
# UI atractiva

Una pantalla "básica" = todo blanco, todo del mismo tamaño, sin acento de color ni elementos visuales. Evitarlo con estas reglas.

## 1. Identidad de marca (aplicar en src/styles.css)
- Tipografía: **Plus Jakarta Sans** (títulos) + **Inter** (texto) vía `<link>` de Google Fonts en `src/index.html` (no instalar paquetes). Fallback `system-ui`.
- Paleta con carácter (reemplaza la de frontend-diseno):
  `--primario #4f46e5` (índigo), `--primario-oscuro #3730a3`, `--acento #f59e0b` (ámbar, solo para destacar), `--exito #10b981`, `--error #ef4444`,
  fondos `--fondo #f5f7fb`, `--superficie #ffffff`, texto `#0f172a` / suave `#64748b`, borde `#e5e7eb`.
- Degradado de marca: `--degradado: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%)`.
- Radios generosos: tarjetas 16px, inputs 10px, botones 10px, chips 999px.
- Sombras en capas: `--sombra-sm: 0 1px 2px rgb(15 23 42/.06)`, `--sombra-md: 0 4px 12px rgb(15 23 42/.08)`, `--sombra-lg: 0 12px 32px rgb(79 70 229/.18)`.

## 2. Jerarquía (lo que más se nota)
- Cada pantalla tiene una **cabecera/hero**: banda con `--degradado`, título grande (28–36px, peso 700–800, `letter-spacing: -0.02em`), subtítulo en blanco 80% y una ilustración o icono grande a la derecha.
- Escala tipográfica clara: 32 / 24 / 18 / 15 / 13px. Etiquetas pequeñas en mayúsculas con `letter-spacing: .06em` para "overlines".
- Un solo botón primario por vista, con degradado o color primario y sombra `--sombra-lg`; secundarios en contorno o "ghost".
- Números de paso / badges con fondo de color suave (primario al 10%) y texto de color.

## 3. Profundidad y fondo
- Fondo de página no plano: `--fondo` + formas decorativas difusas (círculos `filter: blur(60px)` con primario/rosa al 15–25% opacidad, `position: fixed; z-index:-1`), o patrón de puntos sutil con `radial-gradient`.
- Tarjetas sobre el fondo con borde fino + sombra; tarjeta principal puede usar "glass": `background: rgb(255 255 255/.75); backdrop-filter: blur(12px)`.
- Separar zonas con color, no solo con líneas.

## 4. Elementos visuales
- Iconos en todos los títulos de sección, botones principales y campos (skill `iconos-svg`).
- Ilustración ligera hecha con SVG inline (birrete, libro, figuras geométricas) en héroes y estados vacíos; nada de imágenes externas con derechos.
- Avatares con iniciales sobre degradado para personas (alumno, profesor).
- Chips/badges de color para estados (Matriculado, Pendiente) y niveles (Primaria/Secundaria con colores distintos).

## 5. Checklist antes de entregar
- [ ] ¿Hay al menos un área con degradado o color fuerte en la vista?
- [ ] ¿Se distingue en 2 segundos qué es lo más importante?
- [ ] ¿Cada sección tiene icono y el botón principal destaca?
- [ ] ¿Hay estados hover/focus/cargando (skill `microinteracciones`)?
- [ ] ¿Se ve bien a 375px y a 1440px?
- [ ] Contraste AA del texto sobre degradados (texto blanco, peso ≥ 600).
