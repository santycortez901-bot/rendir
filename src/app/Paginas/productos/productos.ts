import { Component } from '@angular/core';
import { Producto } from '../../models/producto';
import { RouterLink } from "@angular/router";
import { CarritoService } from '../../servicios/carrito-service';
import { FavoritoService } from '../../servicios/favorito-service';

@Component({
  selector: 'app-productos',
  imports: [RouterLink],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})

export class Productos {
  constructor(
    private carritoservice: CarritoService,
    private favoritosService: FavoritoService
  ){}
 

  Productos: Producto[]= [
    {id: 1,
     nombre: "MASTER TOOLS MAQUINA DE CORTE HEAVY DUTY",
     img: "/assets/maquina1.webp",
     precio: 120000,
     disponibilidad: true,
     precioI:150000,
     stock:4,
     cantidad:1
    },
    {id: 2,
     nombre: "BABYLISS PRO LO PRO FX MAQUINA TRIMMER GOLD FX726GAR",
     img: "/assets/maquina2.webp",
     precio: 350000,
     disponibilidad: true,
     precioI: 375000,
     stock:7,
     cantidad:1
    },
    {id: 3,
     nombre: "B-WAY PROFESIONAL TOOLS CLIPPER FASTER",
     img: "/assets/maquina3.webp",
     precio: 69000,
     disponibilidad: true,
     precioI:100000,
     stock:3,
     cantidad:1
    },
    {id: 4,
     nombre: "WAHL PROFESSIONAL MAGIC CLIPS CORDLESS",
     img: "/assets/maquina4.webp",
     precio: 340000,
     disponibilidad: true,
     precioI:340000,
     stock:9,
     cantidad:1
    },
    {id: 5,
     nombre: "MASTER TOOLS MAQUINA DE CORTE SWISS LINE ARMOR FIGHTER MT 206",
     img: "/assets/maquina5.webp",
     precio: 200000,
     disponibilidad: true,
     precioI:200000,
     stock:3,
     cantidad:1
    },
    {id: 6,
     nombre: "VIGGO MAQUINA DE CORTE CLIPPER SHOCK EDITION 2A V-015",
     img: "/assets/maquina6.webp",
     precio: 250000,
     disponibilidad: true,
     precioI:260000,
     stock:18,
     cantidad:1
    },
    {id: 7,
     nombre: "BABYLISS PRO LO PRO FX MAQUINA DE CORTE FX825GAR",
     img: "/assets/maquina7.webp",
     precio: 375000,
     disponibilidad: true,
     precioI:400000,
     stock:5,
     cantidad:1,
    },
    {id: 8,
     nombre: "Máquina Para Cortar Pelo Profesional Gamma BOOSTED GP601M",
     img: "/assets/maquina8.webp",
     precio: 200000,
     disponibilidad: true,
     precioI:250000,
     stock:8,
     cantidad:1,
    },
    {id: 9,
     nombre: "BABYLISS PRO LO PRO FX MAQUINA DE CORTE FX825GAR",
     img: "/assets/maquina9.webp",
     precio: 366000,
     disponibilidad: true,
     precioI:399999,
     stock:5,
     cantidad:1,
    }
  ]
  agregarCarrito(p:Producto){
    this.carritoservice.agregar(p)
  }
  agregarFavorito(p:Producto){
    this.favoritosService.agregar(p)
  }
}

