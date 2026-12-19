import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MatriculaResponse } from '../../../services/api';
import { Icono } from '../../../shared/icono/icono';

@Component({
  selector: 'app-matricula-exito',
  imports: [Icono],
  templateUrl: './matricula-exito.html',
  styleUrl: './matricula-exito.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MatriculaExito {
  resultado = input.required<MatriculaResponse>();
  documento = input.required<string>();

  // En React: prop callback onNuevaMatricula()
  nuevaMatricula = output<void>();

  protected usuarioCreado = computed(() => `EST-${this.documento()}`);

  protected fechaFormateada = computed(() => {
    const raw = this.resultado().fechaMatricula;
    const fecha = new Date(raw);
    if (Number.isNaN(fecha.getTime())) {
      return raw;
    }
    return new Intl.DateTimeFormat('es-PE', {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(fecha);
  });
}
