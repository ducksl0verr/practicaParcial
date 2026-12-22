import { CommonModule } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Orders } from '../Model/Orders';
import { OrdenServicio } from '../Service/orden-servicio';

@Component({
  imports: [CommonModule, RouterModule],
  selector: 'app-orden-lista',
  styleUrl: './orden-lista.css',
  templateUrl: './orden-lista.html',
})
export class OrdenLista implements OnInit{
  ordenes = signal<Orders[]> ([]);
  busqueda = signal('');

  filtrados = computed(()=>{
    const termino = this.busqueda().trim().toLowerCase();
    if(!termino){
      return this.ordenes();
    }

    return this.ordenes().filter(o => 
      o.name.toLowerCase().includes(termino)
    );
  });

  constructor(
    private oService: OrdenServicio
  ){}

  ngOnInit(){
    this.cargarOrdenes();
  }

  cargarOrdenes(){
    this.oService.getAll().subscribe({
      next: (data) => {
        console.log("Ordenes obtenidas: ", data);
        this.ordenes.set(data);
      },
      error: (e) => {
        console.error('Hubo un error: ', e);
      }
    });
  }

  eliminarOrden(id: string){
    if(!confirm('¿Desea eliminar la orden?')) return;
    this.oService.delete(id).subscribe({
      next: ()=>{
        alert('Orden eliminada con éxito.');
        this.cargarOrdenes();
      },
      error: (e) =>{
        console.error('Hubo un error al intetar eliminar la orden: ', e);
      }
    })
  }

}
