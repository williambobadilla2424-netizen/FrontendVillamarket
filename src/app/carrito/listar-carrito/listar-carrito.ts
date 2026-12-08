import { Component,inject,signal, ChangeDetectorRef } from '@angular/core';
import { Carrito } from '../../models/carrito';
import { CarritoService } from '../carrito-service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CommonModule,RouterLink],
  selector: 'app-listar-carrito',
  templateUrl: './listar-carrito.html',
})
export class ListarCarrito {
  carritos = signal<Carrito[]>([]);
    Carrito2 : Carrito[]=[];
    private carritoService = inject(CarritoService);
    private cdr = inject(ChangeDetectorRef)
  
    carritoEliminarId = signal<number | null>(null);
  
    constructor(){
      this.cargar()
    }
    cargar(){
      this.carritoService.obtenerTodosLosCarritos().subscribe({ 
        next: (carritos) => {
          this.Carrito2=carritos;
          this.cdr.detectChanges()
        },
        error: (error) => console.error(error),
      });
    }
      
      eliminar(id:number) {
        const car = this.carritos().find(e => e.id === id); 
        const idCar = car ? car.id: "ID: " + id; 
        if(confirm(`¿Estas seguro de elimar el pago con el Id  ${idCar}?`)){ 
          this.carritoService.eliminarCarrito(id).subscribe({
            next: () => {
              this.cargar();
            },
            error: (error) => console.error(error), 
          });
      }
    }
}
