import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})

export class CarritoService {
  carrito: Producto[] = []
  agregar(objeto: Producto) {
    this.carrito.push(objeto)
  }

  array() {
    return this.carrito
  }

  aumentarCant(id: number) {
    const producto =
      this.carrito.find(p => p.id === id);
    if (producto) {
      if(producto.stock>producto.cantidad) {
        producto.cantidad++;
      }
      
    }
  }
  disminuirCant(id: number) {
    const producto =
      this.carrito.find(p => p.id === id);
    if (producto) {
      if(producto.cantidad>1) {
        producto.cantidad--;
      }
      
    }
  }
  eliminar(id: number) {
this.carrito =
this.carrito.filter(p => p.id !== id);
  }
}
