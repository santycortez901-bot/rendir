import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { CarritoService } from '../../servicios/carrito-service';

@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito implements OnInit{
  productosCarrito: Producto[]=[]
  
  constructor (
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.productosCarrito =
    this.carritoService.array()
  }

  aumentar(id: number){
    this.carritoService.aumentarCant(id);
}
disminuir(id: number){
this.carritoService.disminuirCant(id);
}

eliminar(id: number){
this.carritoService.eliminar(id);
this.productosCarrito =
this.carritoService.array();
}


subtotal(precio:number, stock:number) {
      return precio*stock
}

total() {
  let total = 0;
  for (let producto of this.productosCarrito) {
    total += producto.precio * producto.cantidad
  }
  return total
}




}
