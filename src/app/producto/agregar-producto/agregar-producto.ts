import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductoService } from '../producto-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule,RouterModule],
  selector: 'app-agregar-producto',
  templateUrl: './agregar-producto.html',
})
export class AgregarProducto {
    private productoService = inject(ProductoService);
    private router = inject(Router);
  
    producto : Producto = {
      id: 0,
      nombre: '',
      precio: 0,
      cantidad: 0,
      idCategoria: 0
    }
  
    guardando = true;
    error = "";
  
    onSubmit(){
      this.productoService.agregarProducto(this.producto).subscribe({
        next: () => {
          this.guardando = true;
          this.router.navigate(['/productos']);
        },
        error: () => {
          this.guardando = false;
          this.error = "Error al agregar el producto. Por favor, inténtelo de nuevo.";
        }
      })
    }
}
