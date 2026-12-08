import { Routes } from '@angular/router';
import { AgregarPago } from './pago/agregar-pago/agregar-pago';
import { ListarPago } from './pago/listar-pago/listar-pago';
import { ActualizarPago } from './pago/actualizar-pago/actualizar-pago';

export const routes: Routes = [
    {path: '',redirectTo : 'pagos',pathMatch:'full'},
    {path: 'agregarPagos',component:AgregarPago},
    {path: 'listarPagos',component:ListarPago},
    {path: 'actualizarPago/:id',component:ActualizarPago}
];
