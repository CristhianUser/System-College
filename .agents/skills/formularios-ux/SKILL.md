---
name: formularios-ux
description: Patrones de UX para que los formularios de frontend-colegio sean agradables (asistente por pasos, vista previa en vivo, controles visuales). Complementa angular-forms. Usar en formularios de más de 4 campos.
---
# Formularios con buena UX

- **Más de 6 campos → asistente por pasos** (stepper): barra de progreso arriba con pasos numerados (completado = check verde, actual = primario, pendiente = gris), botones "Atrás" / "Siguiente" y "Confirmar" en el último. Validar solo el paso actual antes de avanzar (`grupo.invalid → markAllAsTouched`). Paso final = **resumen** para revisar antes de enviar. Estado del paso en un `signal<number>`.
- **Vista previa en vivo** al lado (escritorio) o arriba (móvil): tarjeta tipo carnet que se actualiza mientras escribe (avatar con iniciales, nombre completo, usuario generado `EST-<documento>`, año y sección). Usar `toSignal(form.valueChanges)` o `computed` sobre el valor.
- Controles visuales en lugar de nativos aburridos:
  - Opciones cortas (género, turno) → **segmented control / tarjetas seleccionables** (radio oculto + label estilizado).
  - Números pequeños → input con botones − / +.
  - Fechas → `type="date"` estilizado con icono.
- Inputs con icono a la izquierda, ayuda en gris bajo el campo, contador para límites (8/8 dígitos).
- Texto de botón con verbo concreto: "Registrar matrícula", no "Enviar".
- Tras éxito: pantalla de éxito con check animado, datos clave (usuario y contraseña inicial = documento, avisar que debe cambiarla) y acciones "Nueva matrícula" / "Ir al inicio".
- Nunca perder lo escrito ante un error del servidor.
