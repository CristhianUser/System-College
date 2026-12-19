import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Icono } from '../icono/icono';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  imports: [Icono],
  templateUrl: './toast.html',
  styleUrl: './toast.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastContenedor {
  protected toast = inject(ToastService);
}
