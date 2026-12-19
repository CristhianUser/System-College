---
name: angular-http
description: Llamadas a la API .NET desde Angular en frontend-colegio (servicios, URL base, errores, token JWT). Usar al consumir cualquier endpoint.
---
# HTTP en frontend-colegio

## Reglas
- `provideHttpClient(withInterceptors([...]))` en `app.config.ts`.
- Un servicio por recurso en `src/app/services/` (`matricula.ts`, `auth.ts`...) con `@Injectable({ providedIn: 'root' })` e `inject(HttpClient)`. Hoy existe `services/api.ts`: seguir su estilo; partirlo cuando crezca.
- URL base en **un solo lugar** (`const base = 'http://localhost:5148/api'` o `src/environments`). Nunca repetir la URL en componentes.
- Tipar todo: `http.post<MatriculaResponse>(...)`. Interfaces iguales a los DTOs del backend (skill `contrato-api-colegio`).
- Los componentes no llaman `HttpClient` directo: usan el servicio.
- Errores: leer `err.status` y mostrar mensaje humano:
  - 0 → "No se pudo conectar con el servidor (¿API apagada o CORS?)"
  - 400 → errores de validación (`err.error.errors` de ProblemDetails)
  - 401/403 → sesión inválida o sin permiso → ir a /login
  - 404 → `err.error` / "No encontrado"; 409 → conflicto (ej. ya matriculado)
  - 500 → "Error del servidor"
- Token JWT (cuando exista login): guardarlo en `localStorage` desde `auth.ts`, y un **interceptor funcional** (`HttpInterceptorFn`) que agregue `Authorization: Bearer <token>` y mande a /login en 401.
- No poner credenciales ni secretos en el código del front.
