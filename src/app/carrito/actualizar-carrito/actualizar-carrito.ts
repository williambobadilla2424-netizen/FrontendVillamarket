import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CarritoService } from '../carrito-service';
import { Carrito } from '../../models/carrito'; 
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-actualizar-carrito',
  templateUrl: './actualizar-carrito.html',
})
export class ActualizarCarrito {
    private carritoService = inject(CarritoService);
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private cdr = inject(ChangeDetectorRef);
  
    guardando = false;
    error = "";
  
    carrito: Carrito = {
      id: 0,
      total: 0,
      idUsuario: 0,
      idProducto: 0
    }
  
    id = 0;
    cargando = true;
  
    ngOnInit(): void {
      const idParametro = this.route.snapshot.params['id'];
      if (!this.id) {
        this.carritoService.obtenerPorId(idParametro).subscribe({
          next: (carrito) => {
            this.carrito = carrito;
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
      this.carritoService.actualizarCarrito(this.carrito.id, this.carrito).subscribe({
        next: () => {
          this.guardando = false;
          this.router.navigate(['/carrito'])
        },
  
        error: (error) => {
          this.error = "error actualizando el carrito";
          console.log(error);
          this.guardando = false;
        }
  
      });
  
    }
}
