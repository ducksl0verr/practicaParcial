import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Orders } from '../Model/Orders';
import { OrdenServicio } from '../Service/orden-servicio';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-orden-detalle',
  styleUrl: './orden-detalle.css',
  templateUrl: './orden-detalle.html',
})
export class OrdenDetalle {
  orden = signal<Orders | undefined> (undefined);

  constructor(
    private oSer: OrdenServicio,
    private router: Router,
    private route: ActivatedRoute
  ){}

  ngOnInit(){
    const id = this.route.snapshot.params['id'];
    this.oSer.get(id).subscribe({
      next: (data)=>{
        console.log("Orden obetenida: ", data);
        this.orden.set(data);
      },
      error: (e)=>{
        console.error('Ha ocurrido un error: ', e);
      }
    });
  }

  borrar(id: string){
    if(!confirm('¿Desea eliminar la orden de regalo?')) return;
    this.oSer.delete(id).subscribe({
      next: ()=> {
        alert('Se ha eliminado la orden correctamente.');
        this.router.navigate(['/ordenes']);
      },
      error: (e)=>{
        console.error('Ocurrió un error al intentar eliminar la orden: ', e);
      }
    });
  }

}
