import { Service,inject,Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Producto } from '../models/producto';
import { Observable } from 'rxjs';

@Injectable({
    providedIn:'root'
})

export class ProductoService {
    private httpClient = inject(HttpClient);
    private baseUrl ='http://localhost:8000/api/productos/';

    obtenerTodosLosProductos(): Observable<Producto[]> {
        return this.httpClient.get<Producto[]>(this.baseUrl);
    }
    agregarProducto(producto:Producto): Observable<Producto> {
        return this.httpClient.post<Producto>(this.baseUrl,producto);
    }
    obtenerPorId(producto:Producto): Observable<Producto> {
        return this.httpClient.get<Producto>(`$this.baseUrl/$id`);
    }
    actualizarProducto(id:number,producto:Producto): Observable<Producto> {
        return this.httpClient.put<Producto>(`${this.baseUrl}/${id}`,producto);
    }
    eliminarProducto(id:number): Observable<Producto> {
        return this.httpClient.delete<Producto>(`${this.baseUrl}/${id}`);
    }
}
