import { Injectable, signal } from '@angular/core';

export type TipoToast = 'error' | 'exito' | 'info';

export interface ToastMensaje {
  id: number;
  texto: string;
  tipo: TipoToast;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private siguienteId = 1;
  private timers = new Map<number, ReturnType<typeof setTimeout>>();

  // En React: estado global en Context/Zustand con lista de toasts activos
  readonly lista = signal<ToastMensaje[]>([]);

  mostrar(texto: string, tipo: TipoToast = 'info', duracionMs = 4000) {
    const id = this.siguienteId++;
    this.lista.update((actual) => [...actual, { id, texto, tipo }]);

    const timer = setTimeout(() => this.cerrar(id), duracionMs);
    this.timers.set(id, timer);
  }

  error(texto: string) {
    this.mostrar(texto, 'error', 4000);
  }

  exito(texto: string) {
    this.mostrar(texto, 'exito', 4000);
  }

  cerrar(id: number) {
    const timer = this.timers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
    this.lista.update((actual) => actual.filter((item) => item.id !== id));
  }
}
