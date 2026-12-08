import { Component,inject,signal, ChangeDetectorRef } from '@angular/core';
import { PedidoService } from '../pedido-service';
import { Pedido } from '../../models/pedido';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CommonModule],
  selector: 'app-listar-pedido',
  templateUrl: './listar-pedido.html',
})
export class ListarPedido {
    pedidos = signal<Pedido[]>([]);
    pedidos2 : Pedido[]=[];
    private pedidoService = inject(PedidoService);
    private cdr = inject(ChangeDetectorRef)
  
    pedidoEliminarId = signal<number | null>(null);
  
    constructor(){
      this.cargar()
    }
    cargar(){
      
      
      this.pedidoService.obtenerTodosLosPedidos().subscribe({ 
        next: (pedidos) => {
          this.pedidos2=pedidos;
          this.cdr.detectChanges()
        },
        error: (error) => console.error(error),
      });
    }
      
      eliminar(id:number) {
        const ped = this.pedidos().find(e => e.id === id); 
        const idPed = ped ? ped.id: "ID: " + id; 
        if(confirm(`¿Estas seguro de elimar el pedido con el Id  ${idPed}?`)){ 
          this.pedidoService.eliminarPedido(id).subscribe({
            next: () => {
              this.cargar();
            },
            error: (error) => console.error(error), 
          });
      }
    }
}
