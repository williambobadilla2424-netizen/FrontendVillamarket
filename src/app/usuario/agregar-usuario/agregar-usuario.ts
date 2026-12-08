import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../usuario-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule,RouterModule],
  selector: 'app-agregar-usuario',
  templateUrl: './agregar-usuario.html',
})
export class AgregarUsuario {
  private usuarioService = inject(UsuarioService);
  private router = inject(Router);

  usuario : Usuario = {
    id: 0,
    nombre: '',
    correo: '',
    password: '',
    estado: true,
    idRol: 0
  }

  guardando = true;
  error = "";

  onSubmit(){
    this.usuarioService.agregarUsuario(this.usuario).subscribe({
      next: () => {
        this.guardando = true;
        this.router.navigate(['/usuarios']);
      },
      error: () => {
        this.guardando = false;
        this.error = "Error al agregar el usuario. Por favor, inténtelo de nuevo.";
      }
    })
  }}
