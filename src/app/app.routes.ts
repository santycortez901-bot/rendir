import { Routes } from '@angular/router';
import { Inicio } from './Paginas/inicio/inicio';
import { Contacto } from './Paginas/contacto/contacto';
import { Productos } from './Paginas/productos/productos';
import { Ofertas } from './Paginas/ofertas/ofertas';
import { InicioSesion } from './Auth/inicio-sesion/inicio-sesion';
import { Registro } from './Auth/registro/registro';
import { Carrito } from './compartidos/carrito/carrito';
import { Favoritos } from './compartidos/favoritos/favoritos';

export const routes: Routes = [
    {path:'',redirectTo: 'inicio', pathMatch: 'full'},
    {path:'inicio', component: Inicio},
    {path:'contacto', component: Contacto},
    {path:'productos', component: Productos},
    {path:'ofertas', component: Ofertas},
    {path:'inicio-sesion', component: InicioSesion},
    {path:'registro', component: Registro},
    {path:'carrito', component: Carrito},
    {path:'favoritos', component: Favoritos}
];
