import { Component,inject,signal, ChangeDetectorRef } from '@angular/core';
import { PagoService } from '../pago-service';
import { Pago } from '../../models/pago';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CommonModule,RouterLink],
  selector: 'app-listar-pago',
  templateUrl: './listar-pago.html',
})
export class ListarPago {
  pagos = signal<Pago[]>([]);
  pagos2 : Pago[]=[];
  private pagoService = inject(PagoService);
  private cdr = inject(ChangeDetectorRef)

  pagoEliminarId = signal<number | null>(null);

  constructor(){
    this.cargar()
  }
  cargar(){
    
    
    this.pagoService.obtenerTodosLosPagos().subscribe({ 
      next: (pagos) => {
        this.pagos2=pagos;
        this.cdr.detectChanges()
      },
      error: (error) => console.error(error),
    });
  }
    
    eliminar(id:number) {
      const pago = this.pagos().find(e => e.id === id); 
      const idPago = pago ? pago.id: "ID: " + id; 
      if(confirm(`¿Estas seguro de elimar el pago con el Id  ${idPago}?`)){ 
        this.pagoService.eliminarPago(id).subscribe({
          next: () => {
            this.cargar();
          },
          error: (error) => console.error(error), 
        });
    }
  }
}