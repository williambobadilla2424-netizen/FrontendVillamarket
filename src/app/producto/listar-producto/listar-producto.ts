import { Component,inject,signal, ChangeDetectorRef } from '@angular/core';
import { ProductoService } from '../producto-service';
import { Producto } from '../../models/producto';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CommonModule],
  selector: 'app-listar-producto',
  templateUrl: './listar-producto.html',
})
export class ListarProducto {
  productos = signal<Producto[]>([]);
  productos2 : Producto[]=[];
  private productoService = inject(ProductoService);
  private cdr = inject(ChangeDetectorRef)

  productoEliminarId = signal<number | null>(null);

  constructor(){
    this.cargar()
  }
  cargar(){
    
    
    this.productoService.obtenerTodosLosProductos().subscribe({ 
      next: (productos) => {
        this.productos2=productos;
        this.cdr.detectChanges()
      },
      error: (error) => console.error(error),
    });
  }
    
    eliminar(id:number) {
      const producto = this.productos().find(e => e.id === id); 
      const idProducto = producto ? producto.id: "ID: " + id; 
      if(confirm(`¿Estas seguro de elimar el producto con el Id  ${idProducto}?`)){ 
        this.productoService.eliminarProducto(id).subscribe({
          next: () => {
            this.cargar();
          },
          error: (error) => console.error(error), 
        });
    }
  }}
