import { Service,inject,Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Pedido } from '../models/pedido';
import { Observable } from 'rxjs';

@Injectable({
    providedIn:'root'
})

export class PedidoService {
    private httpClient = inject(HttpClient);
    private baseUrl ='http://localhost:8000/api/pedidos/';

    obtenerTodosLosPedidos(): Observable<Pedido[]> {
        return this.httpClient.get<Pedido[]>(this.baseUrl);
    }
    agregarPedido(pedido:Pedido): Observable<Pedido> {
        return this.httpClient.post<Pedido>(this.baseUrl,pedido);
    }
    obtenerPorId(pedido:Pedido): Observable<Pedido> {
        return this.httpClient.get<Pedido>(`$this.baseUrl/$id`);
    }
    actualizarPedido(id:number,pedido:Pedido): Observable<Pedido> {
        return this.httpClient.put<Pedido>(`${this.baseUrl}/${id}`,pedido);
    }
    eliminarPedido(id:number): Observable<Pedido> {
        return this.httpClient.delete<Pedido>(`${this.baseUrl}/${id}`);
    }
}
