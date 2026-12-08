import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { UsuarioService } from '../usuario-service';
import { Usuario } from '../../models/usuario';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-actualizar-usuario',
  templateUrl: './actualizar-usuario.html',
})
export class ActualizarUsuario {

  private usuarioService = inject(UsuarioService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  guardando = false;
  error = "";

  usuario: Usuario = {
    id: 0,
    nombre: '',
    correo: '',
    password: '',
    estado: true,
    idRol: 0
  }

  id = 0;
  cargando = true;

  ngOnInit(): void {
    const idParametro = this.route.snapshot.params['id'];
    if (!this.id) {
      this.usuarioService.obtenerPorId(idParametro).subscribe({
        next: (usuario) => {
          this.usuario = usuario;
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
    this.usuarioService.actualizarUsuario(this.usuario.id, this.usuario).subscribe({
      next: () => {
        this.guardando = false;
        this.router.navigate(['/usuario'])
      },

      error: (error) => {
        this.error = "error actualizando el usuario";
        console.log(error);
        this.guardando = false;
      }

    });

  }}
