import { HttpErrorResponse } from '@angular/common/http';

/**
 * Convierte un HttpErrorResponse del backend .NET en un mensaje legible en español.
 */
export function mensajeError(err: HttpErrorResponse): string {
  if (err.status === 0) {
    return 'No se pudo conectar con el servidor (¿API apagada o CORS?)';
  }
  if (err.status === 400) {
    const detalle = extraerErroresValidacion(err.error);
    return detalle || err.error?.title || 'Revisa los datos ingresados';
  }
  if (err.status === 401 || err.status === 403) {
    return 'Usuario o contraseña incorrectos, o sin permiso';
  }
  if (err.status === 404) {
    return typeof err.error === 'string' && err.error.trim()
      ? err.error
      : 'No encontrado';
  }
  if (err.status === 409) {
    return typeof err.error === 'string' && err.error.trim()
      ? err.error
      : 'Conflicto: el registro ya existe o no se puede completar';
  }
  if (err.status >= 500) {
    return 'Error del servidor';
  }
  return err.error?.title ?? err.message ?? 'Ocurrió un error inesperado';
}

function extraerErroresValidacion(body: unknown): string {
  if (!body || typeof body !== 'object' || !('errors' in body)) {
    return '';
  }
  const errores = (body as { errors?: Record<string, string[]> }).errors;
  if (!errores) {
    return '';
  }
  return Object.values(errores).flat().join(' ');
}
