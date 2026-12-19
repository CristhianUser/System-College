import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Api } from '../../services/api';
import { mensajeError } from '../../shared/errores';
import { Icono } from '../../shared/icono/icono';
import { ToastService } from '../../shared/toast/toast.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, Icono],
  templateUrl: './login.html',
  styleUrl: './login.css',
  // En React: parecido a React.memo; Angular solo revisa la vista cuando cambian signals o eventos
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private api = inject(Api);
  private router = inject(Router); // En React: const navigate = useNavigate()
  private toast = inject(ToastService);

  // Enlazados con [(ngModel)] (two-way binding; en React: value + onChange)
  usuario = '';
  contrasena = '';

  // En React: const [error, setError] = useState('')
  error = signal('');
  cargando = signal(false);
  mostrarContrasena = signal(false);
  sacudir = signal(false);

  alternarContrasena() {
    this.mostrarContrasena.update((visible) => !visible);
  }

  enviar() {
    if (!this.usuario.trim() || !this.contrasena.trim()) {
      this.error.set('Ingresa tu usuario y contraseña para continuar.');
      this.dispararSacudida();
      return;
    }

    this.error.set('');
    this.cargando.set(true);

    this.api
      .login({ username: this.usuario.trim(), contraseña: this.contrasena })
      .subscribe({
        next: () => {
          this.cargando.set(false);
          this.router.navigate(['/matricula']); // En React: navigate('/matricula')
        },
        error: (err: HttpErrorResponse) => {
          this.cargando.set(false);
          const msg = mensajeError(err);
          this.error.set(msg);
          this.toast.error(msg);
          this.dispararSacudida();
        },
      });
  }

  private dispararSacudida() {
    this.sacudir.set(false);
    setTimeout(() => this.sacudir.set(true), 10);
  }
}
