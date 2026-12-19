import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnInit,
  afterNextRender,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { map } from 'rxjs';
import { AnioRequest, Api } from '../../../services/api';
import { mensajeError } from '../../../shared/errores';
import { Icono } from '../../../shared/icono/icono';
import { ToastService } from '../../../shared/toast/toast.service';

@Component({
  selector: 'app-anio-modal',
  imports: [ReactiveFormsModule, Icono],
  templateUrl: './anio-modal.html',
  styleUrl: './anio-modal.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'alPresionarEscape($event)',
  },
})
export class AnioModal implements OnInit {
  private fb = inject(FormBuilder);
  private api = inject(Api);
  private toast = inject(ToastService);

  // En React: props { aniosExistentes, onCreado, onCerrar }
  aniosExistentes = input<number[]>([]);
  creado = output<number>();
  cerrar = output<void>();

  // En React: useRef<HTMLInputElement>(null)
  private primerInput = viewChild<ElementRef<HTMLInputElement>>('primerInput');

  private validarEntero: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === '') {
      return null;
    }
    const valor = Number(control.value);
    return Number.isInteger(valor) ? null : { entero: true };
  };

  private validarAnioUnico: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === '') {
      return null;
    }
    const valor = Number(control.value);
    if (!Number.isFinite(valor)) {
      return null;
    }
    return this.aniosExistentes().includes(valor) ? { anioDuplicado: true } : null;
  };

  private validarNoVacio: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const texto = typeof control.value === 'string' ? control.value : '';
    return texto.trim().length > 0 ? null : { required: true };
  };

  private validarRangoFechas: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
    const inicio = group.get('inicio')?.value as string | undefined;
    const fin = group.get('fin')?.value as string | undefined;
    if (!inicio || !fin) {
      return null;
    }
    return fin > inicio ? null : { finAnterior: true };
  };

  // Misma estructura exacta que espera POST /api/anio
  form = this.fb.nonNullable.group(
    {
      anio: [
        new Date().getFullYear(),
        [
          Validators.required,
          this.validarEntero,
          Validators.min(2000),
          Validators.max(2100),
          this.validarAnioUnico,
        ],
      ],
      nombreAnio: ['', [Validators.required, this.validarNoVacio, Validators.maxLength(120)]],
      inicio: ['', [Validators.required]],
      fin: ['', [Validators.required]],
    },
    { validators: this.validarRangoFechas },
  );

  // En React: useState(...) para estado de envío, error y feedback
  cargando = signal(false);
  error = signal('');
  sacudir = signal(false);

  nombreLongitud = toSignal(
    this.form.controls.nombreAnio.valueChanges.pipe(map((valor) => valor.length)),
    { initialValue: 0 },
  );

  constructor() {
    // Foco automático al primer campo al montar el modal
    afterNextRender(() => {
      this.primerInput()?.nativeElement.focus();
    });
  }

  ngOnInit() {
    const existentes = this.aniosExistentes();
    const porDefecto =
      existentes.length > 0 ? Math.max(...existentes) + 1 : new Date().getFullYear();
    this.form.controls.anio.setValue(porDefecto);
    this.form.controls.anio.updateValueAndValidity();
  }

  mostrarErrorRango(): boolean {
    return (
      this.form.hasError('finAnterior') &&
      (this.form.controls.fin.touched || this.form.controls.inicio.touched)
    );
  }

  alClickFondo(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.solicitarCerrar();
    }
  }

  alPresionarEscape(event: Event) {
    event.preventDefault();
    this.solicitarCerrar();
  }

  solicitarCerrar() {
    if (!this.cargando()) {
      this.cerrar.emit();
    }
  }

  enviar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.dispararSacudida();
      return;
    }

    const raw = this.form.getRawValue();
    const payload: AnioRequest = {
      anio: Number(raw.anio),
      nombreAnio: raw.nombreAnio.trim(),
      inicio: raw.inicio,
      fin: raw.fin,
    };

    this.error.set('');
    this.cargando.set(true);

    this.api.crearAnio(payload).subscribe({
      next: () => {
        this.cargando.set(false);
        this.toast.exito(`Año lectivo ${payload.anio} creado correctamente.`);
        this.creado.emit(payload.anio);
      },
      error: (err: HttpErrorResponse) => {
        this.cargando.set(false);
        const msg = mensajeError(this.normalizarErrorTexto(err));
        this.error.set(msg);
        this.toast.error(msg);
      },
    });
  }

  private normalizarErrorTexto(err: HttpErrorResponse): HttpErrorResponse {
    if (typeof err.error !== 'string') {
      return err;
    }
    const texto = err.error.trim();
    if (!texto.startsWith('{') && !texto.startsWith('[')) {
      return err;
    }
    try {
      return new HttpErrorResponse({
        error: JSON.parse(texto),
        headers: err.headers,
        status: err.status,
        statusText: err.statusText,
        url: err.url ?? undefined,
      });
    } catch {
      return err;
    }
  }

  private dispararSacudida() {
    this.sacudir.set(false);
    setTimeout(() => this.sacudir.set(true), 10);
  }
}
