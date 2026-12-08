import { Service,inject,Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Pago } from '../models/pago';
import { Observable } from 'rxjs';

@Injectable({
    providedIn:'root'
})

export class PagoService {
    private httpClient = inject(HttpClient);
    private baseUrl ='http://localhost:8000/api/pagos/';

    obtenerTodosLosPagos(): Observable<Pago[]> {
        return this.httpClient.get<Pago[]>(this.baseUrl);
    }
    agregarPago(pago:Pago): Observable<Pago> {
        return this.httpClient.post<Pago>(this.baseUrl,pago);
    }
    obtenerPorId(pago:Pago): Observable<Pago> {
        return this.httpClient.get<Pago>(`$this.baseUrl/$id`);
    }
    actualizarPago(id:number,pago:Pago): Observable<Pago> {
        return this.httpClient.put<Pago>(`${this.baseUrl}/${id}`,pago);
    }
    eliminarPago(id:number): Observable<Pago> {
        return this.httpClient.delete<Pago>(`${this.baseUrl}/${id}`);
    }
}
