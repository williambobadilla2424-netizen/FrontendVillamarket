import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ProductoService } from '../producto-service';
import { Producto } from '../../models/producto';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-actualizar-producto',
  templateUrl: './actualizar-producto.html',
})
export class ActualizarProducto {

  private productoService = inject(ProductoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  guardando = false;
  error = "";

  producto: Producto = {
    id: 0,
    nombre: '',
    precio: 0,
    cantidad: 0,
    idCategoria: 0
  }

  id = 0;
  cargando = true;

  ngOnInit(): void {
    const idParametro = this.route.snapshot.params['id'];
    if (!this.id) {
      this.productoService.obtenerPorId(idParametro).subscribe({
        next: (producto) => {
          this.producto = producto;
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
    this.productoService.actualizarProducto(this.producto.id, this.producto).subscribe({
      next: () => {
        this.guardando = false;
        this.router.navigate(['/productos'])
      },

      error: (error) => {
        this.error = "error actualizando el producto";
        console.log(error);
        this.guardando = false;
      }

    });

  }
}
