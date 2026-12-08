import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Pago } from '../../models/pago';
import { PagoService } from '../pago-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule,RouterModule],
  selector: 'app-agregar-pago',
  templateUrl: './agregar-pago.html',
})
export class AgregarPago {
  private pagoService = inject(PagoService);
  private router = inject(Router);

  pago : Pago = {
    id: 0,
    metodo: '',
    estado: '',
    fecha: new Date(),
    idPedido: 0
  }

  guardando = true;
  error = "";

  onSubmit(){
    this.pagoService.agregarPago(this.pago).subscribe({
      next: () => {
        this.guardando = true;
        this.router.navigate(['/pagos']);
      },
      error: () => {
        this.guardando = false;
        this.error = "Error al agregar el pago. Por favor, inténtelo de nuevo.";
      }
    })
  }
}
