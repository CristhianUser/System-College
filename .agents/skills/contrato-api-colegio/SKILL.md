---
name: contrato-api-colegio
description: Contrato entre el frontend Angular y la API .NET de api-colegio (URLs, requests y responses exactos). Usar siempre que el front envíe o lea datos del backend.
---
# Contrato API (backend-colegio)

Base: `http://localhost:5148/api` (perfil http). CORS debe permitir `http://localhost:4200`.
Los nombres JSON son **exactamente** los de las propiedades C# (camelCase tal cual). No inventar campos: si falta un endpoint, decirlo en la respuesta, no simularlo.

## POST /api/matricula
Request (`matriculaRequest`):
```json
{ "anio": 2026, "seccion": 1,
  "est": { "documento": "12345678", "nombres": "Ana", "primerApellido": "Pérez",
           "segundoApellido": "Díaz", "fechaNacimiento": "2012-05-30", "genero": "F" } }
```
- `anio` = `periodoAnio` (el año, ej. 2026), NO el id. `seccion` = `idSeccion`.
Response (`matriculaResponse`):
```json
{ "fechaMatricula": "2026-12-17T10:00:00", "anio": 2026,
  "estudiante": "Ana Pérez Díaz", "seccion": "1 A Primaria" }
```
Errores: 400 validación (ProblemDetails), 500 si año/sección no existen (pendiente que el backend devuelva 404/409).
El usuario creado es `EST-<documento>` con contraseña = documento.

## POST /api/auth/login — AÚN NO EXISTE
Front envía `{ "username": "...", "contraseña": "..." }`. Respuesta esperada (a definir): token JWT + rol.

## Pendientes en backend (no implementar en front a ciegas)
Listar años, secciones, cursos del usuario, clases, materiales, evaluaciones, calificaciones.

## Mantener al día
Si Claude cambia un DTO del backend, actualizar este archivo en el mismo cambio.
