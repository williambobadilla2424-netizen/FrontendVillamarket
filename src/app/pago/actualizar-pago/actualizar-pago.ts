import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { PagoService } from '../pago-service';
import { Pago } from '../../models/pago';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-actualizar',
  templateUrl: './actualizar-pago.html',
})

export class ActualizarPago implements OnInit {

  private pagoService = inject(PagoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  guardando = false;
  error = "";

  pago: Pago = {
    id: 0,
    metodo: '',
    estado: '',
    fecha: new Date(),
    idPedido: 0
  }

  id = 0;
  cargando = true;

  ngOnInit(): void {
    const idParametro = this.route.snapshot.params['id'];
    if (!this.id) {
      this.pagoService.obtenerPorId(idParametro).subscribe({
        next: (pago) => {
          this.pago = pago;
          this.cargando = false;
          this.cdr.detectChanges();

        },

        error: (error) => {
          this.error = error;
          this.cargando = true;
        }

      });

    }

  }

  onSubmit() {

    this.guardando = true;
    this.error = "";
    this.pagoService.actualizarPago(this.pago.id, this.pago).subscribe({
      next: () => {
        this.guardando = false;
        this.router.navigate(['/pago'])
      },

      error: (error) => {
        this.error = "error actualizando el pago";
        console.log(error);
        this.guardando = false;
      }

    });

  }

}