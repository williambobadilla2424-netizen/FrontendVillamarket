import { Component,inject,signal, ChangeDetectorRef } from '@angular/core';
import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../usuario-service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CommonModule],
  selector: 'app-listar-usuario',
  templateUrl: './listar-usuario.html',
})
export class ListarUsuario {
  usuarios = signal<Usuario[]>([]);
  usuarios2 : Usuario[]=[];
  private usuarioService = inject(UsuarioService);
  private cdr = inject(ChangeDetectorRef)

  usuarioEliminarId = signal<number | null>(null);

  constructor(){
    this.cargar()
  }
  cargar(){
    
    
    this.usuarioService.obtenerTodosLosUsuarios().subscribe({ 
      next: (usuarios) => {
        this.usuarios2=usuarios;
        this.cdr.detectChanges()
      },
      error: (error) => console.error(error),
    });
  }
    
    eliminar(id:number) {
      const usuario = this.usuarios().find(e => e.id === id); 
      const idUsuario = usuario ? usuario.id: "ID: " + id; 
      if(confirm(`¿Estas seguro de elimar el usuario con el Id  ${idUsuario}?`)){ 
        this.usuarioService.eliminarUsuario(id).subscribe({
          next: () => {
            this.cargar();
          },
          error: (error) => console.error(error), 
        });
    }
  }}
