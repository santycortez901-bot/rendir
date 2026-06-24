import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class FavoritoService {
  favorito: Producto[]=[]

  agregar(objeto: Producto) {
    this.favorito.push(objeto)
  }

  array() {
    return this.favorito
  }

  eliminar(id: number) {
  this.favorito =
  this.favorito.filter(p => p.id !== id);
  }
}
