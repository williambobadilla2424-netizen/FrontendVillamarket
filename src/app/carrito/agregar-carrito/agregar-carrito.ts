import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Carrito } from '../../models/carrito';
import { CarritoService } from '../carrito-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule,RouterModule],
  selector: 'app-agregar-carrito',
  templateUrl: './agregar-carrito.html',
})
export class AgregarCarrito {
  private carritoService = inject(CarritoService);
    private router = inject(Router);
  
    carrito : Carrito = {
      id: 0,
      total: 0,
      idUsuario: 0,
      idProducto: 0
    }
  
    guardando = true;
    error = "";
  
    onSubmit(){
      this.carritoService.agregarCarrito(this.carrito).subscribe({
        next: () => {
          this.guardando = true;
          this.router.navigate(['/carrito']);
        },
        error: () => {
          this.guardando = false;
          this.error = "Error al agregar el carrito. Por favor, inténtelo de nuevo.";
        }
      })
    }
}
