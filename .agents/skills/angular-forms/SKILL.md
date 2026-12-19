---
name: angular-forms
description: Cómo hacer formularios en frontend-colegio (reactivos tipados, validaciones, errores, envío). Usar en cualquier formulario.
---
# Formularios Angular

## Reglas
- Por defecto **formularios reactivos tipados**: `inject(FormBuilder).nonNullable.group({...})`, `ReactiveFormsModule`, `formControlName`, `formGroupName` para objetos anidados (ej. `est`).
- `[(ngModel)]` solo para formularios de 1–2 campos sin validación compleja.
- La forma del grupo debe coincidir **exacto** con el request del backend (ver skill `contrato-api-colegio`), así se envía `form.getRawValue()` sin mapear.
- Validaciones: `Validators.required`, `pattern`, `minLength`, `min`. DNI: `/^\d{8}$/`.
- Mostrar error bajo el campo solo si `touched && invalid`, con texto en español concreto ("El documento debe tener 8 dígitos").
- Al enviar: si `form.invalid` → `markAllAsTouched()` y salir.
- Signals `cargando`, `error`, `resultado`. Botón `[disabled]="cargando()"` y texto "Guardando...".
- Fechas: `<input type="date">` entrega `AAAA-MM-DD`, que es lo que espera `DateOnly` en .NET.
- Números: `<input type="number">` y valor por defecto numérico (no string).
- Accesibilidad: cada input dentro de `<label>` o con `for`/`id`; `autocomplete` en login (`username`, `current-password`).
- Tras guardar con éxito: mostrar resumen y `form.reset()` si corresponde.
