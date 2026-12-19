import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

const base = 'http://localhost:5148/api';

export interface EstudianteRequest {
  documento: string;
  nombres: string;
  primerApellido: string;
  segundoApellido: string;
  fechaNacimiento: string; /* AAAA-MM-DD */
  genero: string;
}

export interface MatriculaRequest {
  anio: number;
  seccion: number;
  est: EstudianteRequest;
}

export interface MatriculaResponse {
  fechaMatricula: string;
  anio: number;
  estudiante: string;
  seccion: string;
}

export interface SeccionResponse {
  seccionId: number;
  seccionNombre: string;
}

export interface GradoResponse {
  grado: string;
  seccionesResponses: SeccionResponse[];
}

export interface NivelResponse {
  nivelId: number;
  nivel: string;
  gradosResponse: GradoResponse[];
}

export interface AnioResponse {
  anioPeriodo: number;
}

export interface AnioRequest {
  anio: number;
  nombreAnio: string;
  inicio: string;
  fin: string;
}

// En React: archivo api.ts con fetch/axios; providedIn: 'root' lo hace singleton en toda la app
@Injectable({ providedIn: 'root' })
export class Api {
  // Inyección de dependencias (similar a consumir un Context global)
  private http = inject(HttpClient);

  // Endpoint aún no existe en backend
  login(body: { username: string; contraseña: string }) {
    return this.http.post(`${base}/auth/login`, body);
  }

  // Devuelve un Observable (como una Promise que solo se ejecuta al hacer .subscribe())
  matricular(body: MatriculaRequest): Observable<MatriculaResponse> {
    return this.http.post<MatriculaResponse>(`${base}/matricula`, body);
  }

  niveles(): Observable<NivelResponse[]> {
    return this.http.get<NivelResponse[]>(`${base}/nivel`);
  }

  anios(): Observable<AnioResponse[]> {
    return this.http.get<AnioResponse[]>(`${base}/anio`);
  }

  crearAnio(body: AnioRequest): Observable<string> {
    return this.http.post(`${base}/anio`, body, { responseType: 'text' });
  }
}
