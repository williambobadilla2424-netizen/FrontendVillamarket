import { Component, ChangeDetectorRef,inject,OnInit } from '@angular/core';
import { PedidoService } from '../pedido-service';
import { Pedido } from '../../models/pedido';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute,Router,RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-actualizar-pedido',
  templateUrl: './actualizar-pedido.html',
})
export class ActualizarPedido implements OnInit {

  private pedidoService = inject(PedidoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  guardando = false;
  error = "";

  pedido : Pedido = {
    id: 0,
    fecha: new Date(),
    estado: '',
    direccion: '',
    idUsuario: 0,
    idCarrito: 0
  }

  id = 0;
  cargando = true;

  ngOnInit(): void {
    const idParametro = this.route.snapshot.params['id'];
    if (!this.id) {
      this.pedidoService.obtenerPorId(idParametro).subscribe({
        next: (pedido) => {
          this.pedido = pedido;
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
    this.pedidoService.actualizarPedido(this.pedido.id, this.pedido).subscribe({
      next: () => {
        this.guardando = false;
        this.router.navigate(['/pedido'])
      },

      error: (error) => {
        this.error = "error actualizando el pedido";
        console.log(error);
        this.guardando = false;
      }

    });

  }
}
