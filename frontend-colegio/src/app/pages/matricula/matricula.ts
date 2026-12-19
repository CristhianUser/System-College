import { TitleCasePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, map, of } from 'rxjs';
import {
  AnioResponse,
  Api,
  GradoResponse,
  MatriculaRequest,
  MatriculaResponse,
  NivelResponse,
} from '../../services/api';
import { mensajeError } from '../../shared/errores';
import { Icono } from '../../shared/icono/icono';
import { ToastService } from '../../shared/toast/toast.service';
import { AnioModal } from './anio-modal/anio-modal';
import { CarnetPreview } from './carnet-preview/carnet-preview';
import { MatriculaExito } from './matricula-exito/matricula-exito';

type Paso = 1 | 2 | 3;

@Component({
  selector: 'app-matricula',
  imports: [ReactiveFormsModule, TitleCasePipe, Icono, CarnetPreview, MatriculaExito, AnioModal],
  templateUrl: './matricula.html',
  styleUrl: './matricula.css',
  // En React: parecido a React.memo; Angular solo revisa la vista cuando cambian signals o eventos
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Matricula {
  private fb = inject(FormBuilder);
  private api = inject(Api);
  private toast = inject(ToastService);

  // Misma estructura exacta que espera POST /api/matricula (contrato-api-colegio)
  form = this.fb.nonNullable.group({
    anio: [0, [Validators.required, Validators.min(1)]],
    seccion: this.fb.control<number | null>(null, [Validators.required]),
    est: this.fb.nonNullable.group({
      documento: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      nombres: ['', [Validators.required]],
      primerApellido: ['', [Validators.required]],
      segundoApellido: ['', [Validators.required]],
      fechaNacimiento: ['', [Validators.required]],
      genero: ['M', [Validators.required]],
    }),
  });

  // Atajo para leer los controles del estudiante desde la plantilla
  est = this.form.controls.est;

  // En React: const [paso, setPaso] = useState<1 | 2 | 3>(1)
  paso = signal<Paso>(1);
  resultado = signal<MatriculaResponse | null>(null);
  documentoRegistrado = signal('');
  error = signal('');
  errorNiveles = signal('');
  anios = signal<AnioResponse[]>([]);
  cargandoAnios = signal(true);
  errorAnios = signal('');
  modalAnioAbierto = signal(false);
  cargando = signal(false);
  sacudir = signal(false);

  private btnNuevoAnio = viewChild<ElementRef<HTMLButtonElement>>('btnNuevoAnio');

  aniosPeriodos = computed(() => this.anios().map((a) => a.anioPeriodo));

  // Carga los niveles (con grados y secciones anidados) al iniciar el componente
  niveles = toSignal(
    this.api.niveles().pipe(
      catchError((err: HttpErrorResponse) => {
        this.errorNiveles.set(`No se pudieron cargar los niveles. ${mensajeError(err)}`);
        return of<NivelResponse[]>([]);
      }),
    ),
    { initialValue: [] },
  );

  nivelSel = signal<NivelResponse | null>(null);
  gradoSel = signal<GradoResponse | null>(null);

  // Convierte el stream valueChanges del formulario en una signal reactiva para el carnet en vivo
  vistaPrevia = toSignal(this.form.valueChanges.pipe(map(() => this.form.getRawValue())), {
    initialValue: this.form.getRawValue(),
  });

  // En React: useMemo(...) derivados del estado actual
  docLongitud = computed(() => this.vistaPrevia().est.documento.length);

  seccionTexto = computed(() => {
    const nivel = this.nivelSel();
    const grado = this.gradoSel();
    const seccionId = this.vistaPrevia().seccion;
    if (!nivel || !grado || seccionId === null) {
      return '';
    }
    const seccion = grado.seccionesResponses.find((s) => s.seccionId === Number(seccionId));
    if (!seccion) {
      return '';
    }
    const nivelTitulo = nivel.nivel
      .toLowerCase()
      .replace(/(^|\s)\S/g, (letra) => letra.toUpperCase());
    return `${nivelTitulo} · ${grado.grado} · ${seccion.seccionNombre}`;
  });

  readonly pasosMeta = [
    { numero: 1 as Paso, titulo: 'Año y sección' },
    { numero: 2 as Paso, titulo: 'Estudiante' },
    { numero: 3 as Paso, titulo: 'Confirmar' },
  ];

  constructor() {
    this.cargarAnios();
  }

  abrirModalAnio() {
    this.modalAnioAbierto.set(true);
  }

  cerrarModalAnio() {
    this.modalAnioAbierto.set(false);
    setTimeout(() => this.btnNuevoAnio()?.nativeElement.focus(), 0);
  }

  alCrearAnio(periodo: number) {
    this.cerrarModalAnio();
    this.form.controls.anio.setValue(periodo);
    this.cargarAnios(periodo);
  }

  private cargarAnios(periodoPreferido?: number) {
    if (this.anios().length === 0) {
      this.cargandoAnios.set(true);
    }
    this.errorAnios.set('');

    this.api.anios().subscribe({
      next: (lista) => {
        this.cargandoAnios.set(false);
        this.anios.set(lista);

        if (periodoPreferido !== undefined) {
          this.form.controls.anio.setValue(periodoPreferido);
          return;
        }

        const actual = this.form.controls.anio.getRawValue();
        if (!lista.some((a) => a.anioPeriodo === actual)) {
          this.form.controls.anio.setValue(this.calcularAnioPorDefecto(lista));
        }
      },
      error: () => {
        this.cargandoAnios.set(false);
        this.errorAnios.set('No se pudieron cargar los años.');
      },
    });
  }

  private calcularAnioPorDefecto(lista: AnioResponse[]): number {
    if (lista.length === 0) {
      return 0;
    }
    const anioActual = new Date().getFullYear();
    if (lista.some((a) => a.anioPeriodo === anioActual)) {
      return anioActual;
    }
    return lista[lista.length - 1].anioPeriodo;
  }

  elegirNivel(nivelId: number) {
    const encontrado = this.niveles().find((n) => n.nivelId === nivelId) ?? null;
    this.nivelSel.set(encontrado);
    this.gradoSel.set(null);
    this.form.controls.seccion.setValue(null);
    this.form.controls.seccion.markAsUntouched();
  }

  elegirGrado(indice: number) {
    const nivel = this.nivelSel();
    const encontrado = nivel?.gradosResponse[indice] ?? null;
    this.gradoSel.set(encontrado);
    this.form.controls.seccion.setValue(null);
    this.form.controls.seccion.markAsUntouched();
  }

  siguientePaso() {
    this.error.set('');
    if (this.paso() === 1) {
      const { anio, seccion } = this.form.controls;
      if (anio.invalid || seccion.invalid) {
        anio.markAsTouched();
        seccion.markAsTouched();
        this.dispararSacudida();
        return;
      }
      this.paso.set(2);
      return;
    }

    if (this.paso() === 2) {
      if (this.est.invalid) {
        this.est.markAllAsTouched();
        this.dispararSacudida();
        return;
      }
      this.paso.set(3);
    }
  }

  pasoAnterior() {
    this.error.set('');
    const actual = this.paso();
    if (actual === 3) {
      this.paso.set(2);
    } else if (actual === 2) {
      this.paso.set(1);
    }
  }

  irAPaso(destino: Paso) {
    if (destino < this.paso()) {
      this.error.set('');
      this.paso.set(destino);
    }
  }

  enviar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.dispararSacudida();
      return;
    }

    const raw = this.form.getRawValue();
    if (raw.seccion === null) {
      this.form.controls.seccion.markAsTouched();
      this.dispararSacudida();
      return;
    }

    const payload: MatriculaRequest = {
      ...raw,
      anio: Number(raw.anio),
      seccion: Number(raw.seccion),
    };

    this.error.set('');
    this.cargando.set(true);

    this.api.matricular(payload).subscribe({
      next: (res) => {
        this.cargando.set(false);
        this.documentoRegistrado.set(payload.est.documento);
        this.resultado.set(res);
        this.toast.exito('Matrícula registrada correctamente.');
      },
      error: (err: HttpErrorResponse) => {
        this.cargando.set(false);
        const msg = mensajeError(err);
        this.error.set(msg);
        this.toast.error(msg);
      },
    });
  }

  iniciarNuevaMatricula() {
    this.form.reset({
      anio: this.calcularAnioPorDefecto(this.anios()),
      seccion: null,
      est: {
        documento: '',
        nombres: '',
        primerApellido: '',
        segundoApellido: '',
        fechaNacimiento: '',
        genero: 'M',
      },
    });
    this.nivelSel.set(null);
    this.gradoSel.set(null);
    this.resultado.set(null);
    this.documentoRegistrado.set('');
    this.error.set('');
    this.paso.set(1);
  }

  private dispararSacudida() {
    this.sacudir.set(false);
    setTimeout(() => this.sacudir.set(true), 10);
  }
}
