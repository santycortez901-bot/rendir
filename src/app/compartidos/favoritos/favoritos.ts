import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { FavoritoService } from '../../servicios/favorito-service';



@Component({
  selector: 'app-favoritos',
  imports: [],
  templateUrl: './favoritos.html',
  styleUrl: './favoritos.css',
})
export class Favoritos implements OnInit{
  favoritosCarrito: Producto[]=[]
    
    constructor (
      private favoritosService: FavoritoService
    ) {}

    ngOnInit(): void {
    this.favoritosCarrito =
    this.favoritosService.array()
  }



  agregarFavoritos(p:Producto){
    const producto = this.favoritosCarrito.find(
      H => H === p
    ) 
    if (producto) 
    this.favoritosService.agregar(p)
  }

  eliminar(id: number){
this.favoritosService.eliminar(id);
this.favoritosCarrito =
this.favoritosService.array();
}


}
