import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatriculaRequest } from '../../../services/api';
import { Icono } from '../../../shared/icono/icono';

@Component({
  selector: 'app-carnet-preview',
  imports: [Icono],
  templateUrl: './carnet-preview.html',
  styleUrl: './carnet-preview.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarnetPreview {
  // En React: props { datos, seccionTexto }
  datos = input.required<Pick<MatriculaRequest, 'anio' | 'est'>>();
  seccionTexto = input('');

  // En React: useMemo(...) derivados del estado del formulario en vivo
  protected iniciales = computed(() => {
    const { nombres, primerApellido } = this.datos().est;
    const n = nombres.trim().charAt(0);
    const a = primerApellido.trim().charAt(0);
    const par = `${n}${a}`.toUpperCase();
    return par || 'ES';
  });

  protected nombreCompleto = computed(() => {
    const { nombres, primerApellido, segundoApellido } = this.datos().est;
    const partes = [nombres, primerApellido, segundoApellido]
      .map((p) => p.trim())
      .filter(Boolean);
    return partes.length ? partes.join(' ') : 'Nombre del estudiante';
  });

  protected tieneNombre = computed(() => {
    const { nombres, primerApellido } = this.datos().est;
    return Boolean(nombres.trim() || primerApellido.trim());
  });

  protected usuarioGenerado = computed(() => {
    const doc = this.datos().est.documento.trim();
    return `EST-${doc || '00000000'}`;
  });

  protected documentoValido = computed(() => /^\d{8}$/.test(this.datos().est.documento.trim()));

  protected generoTexto = computed(() =>
    this.datos().est.genero === 'F' ? 'Femenino' : 'Masculino',
  );
}
