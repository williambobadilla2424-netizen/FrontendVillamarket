import { Service,inject,Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Carrito } from '../models/carrito';
import { Observable } from 'rxjs';

@Injectable({
    providedIn:'root'
})

export class CarritoService {
    private httpClient = inject(HttpClient);
    private baseUrl ='http://localhost:8000/api/carrito/';

    obtenerTodosLosCarritos(): Observable<Carrito[]> {
        return this.httpClient.get<Carrito[]>(this.baseUrl);
    }
    agregarCarrito(carrito:Carrito): Observable<Carrito> {
        return this.httpClient.post<Carrito>(this.baseUrl,carrito);
    }
    obtenerPorId(carrito:Carrito): Observable<Carrito> {
        return this.httpClient.get<Carrito>(`$this.baseUrl/$id`);
    }
    actualizarCarrito(id:number,carrito:Carrito): Observable<Carrito> {
        return this.httpClient.put<Carrito>(`${this.baseUrl}/${id}`,carrito);
    }
    eliminarCarrito(id:number): Observable<Carrito> {
        return this.httpClient.delete<Carrito>(`${this.baseUrl}/${id}`);
    }
}
