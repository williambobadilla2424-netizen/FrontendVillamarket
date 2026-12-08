import { Service,inject,Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../models/usuario';
import { Observable } from 'rxjs';

@Injectable({
    providedIn:'root'
})

export class UsuarioService {
    private httpClient = inject(HttpClient);
    private baseUrl ='http://localhost:8000/api/usuarios/';

    obtenerTodosLosUsuarios(): Observable<Usuario[]> {
        return this.httpClient.get<Usuario[]>(this.baseUrl);
    }
    agregarUsuario(usuario:Usuario): Observable<Usuario> {
        return this.httpClient.post<Usuario>(this.baseUrl,usuario);
    }
    obtenerPorId(usuario:Usuario): Observable<Usuario> {
        return this.httpClient.get<Usuario>(`$this.baseUrl/$id`);
    }
    actualizarUsuario(id:number,usuario:Usuario): Observable<Usuario> {
        return this.httpClient.put<Usuario>(`${this.baseUrl}/${id}`,usuario);
    }
    eliminarUsuario(id:number): Observable<Usuario> {
        return this.httpClient.delete<Usuario>(`${this.baseUrl}/${id}`);
    }
}
