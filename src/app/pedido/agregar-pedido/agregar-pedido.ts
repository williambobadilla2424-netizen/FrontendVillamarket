import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Pedido } from '../../models/pedido';
import { PedidoService } from '../pedido-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-agregar-pedido',
  templateUrl: './agregar-pedido.html',
})
export class AgregarPedido {
    private pedidoService = inject(PedidoService);
    private router = inject(Router);
  
    pedido : Pedido = {
      id: 0,
      fecha: new Date(),
      estado: '',
      direccion: '',
      idUsuario: 0,
      idCarrito: 0
    }
  
    guardando = true;
    error = "";
  
    onSubmit(){
      this.pedidoService.agregarPedido(this.pedido).subscribe({
        next: () => {
          this.guardando = true;
          this.router.navigate(['/pedidos']);
        },
        error: () => {
          this.guardando = false;
          this.error = "Error al agregar el pedido. Por favor, inténtelo de nuevo.";
        }
      })
    }
}
