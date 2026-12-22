import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { form, FormField, max, maxLength, min, minLength, required } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Orders } from '../Model/Orders';
import { OrdenServicio } from '../Service/orden-servicio';
import { identifierName } from '@angular/compiler';
import { Status } from '../Enum/Status';

@Component({
  imports: [CommonModule, RouterModule, FormField],
  selector: 'app-orden-formulario',
  styleUrl: './orden-formulario.css',
  templateUrl: './orden-formulario.html',
})
export class OrdenFormulario {

  readonly Status = Status;
  ordenId: string | null = null;
  cargando = signal(false);
  error = signal('');

  ordenModel = signal<Orders>({
    name: '',
    age: 0,
    requestedGift: '',
    status: this.Status.EN_PROCESO,
    notes: ''
  });

  ordenForm = form(this.ordenModel, (campo) => {
      required(campo.name, { message: 'El nombre es obligatorio.'});
      minLength(campo.name, 3, { message: 'El nombre debe tener al menos tres (3) caracteres.'});

      required(campo.requestedGift, { message: 'El regalo es obligatorio.'});
      minLength(campo.requestedGift, 3, { message: 'El nombre del regalo debe tener al menos tres (3) caracteres.'});

      required(campo.age, { message: 'La edad es obligatoria.'});
      min(campo.age, 1, { message: 'El niño no puede ser menor a un (1) año.' });
      max(campo.age, 14, { message: 'El niño no puede ser mayor a catoce (14) años.' });

      required(campo.status, { message: 'El estado es obligatorio.'});

      maxLength(campo.notes, 150, {message: 'La nota no puede contener más de 150 caracteres.' });
  });

  constructor(
    private oSer: OrdenServicio,
    private router: Router,
    private route: ActivatedRoute
  ){}

  ngOnInit(){
    this.ordenId = this.route.snapshot.params['id'];
    if(this.ordenId){
      this.oSer.get(this.ordenId).subscribe({
        next: (data) => {
          this.ordenModel.set({
            name: data.name,
            age: data.age,
            requestedGift: data.requestedGift,
            status: data.status,
            notes: data.notes
          });
        },
        error: (e)=>{
          console.error('Hubo un error: ', e);
        }
      })
    }
  }

  onSubmit(e: Event){
    e.preventDefault();
    if(this.ordenForm().invalid() ){
      this.ordenForm().markAsTouched();
      return;
    }
    const data = this.ordenModel();
    this.cargando.set(true);
    this.error.set('');

    if(this.ordenId){

      const orden: Orders = {
        id: this.ordenId,
        ...data
      }

      this.oSer.put(orden).subscribe({
        next: ()=>{
          alert('Orden actualizada correctamente');
          this.router.navigate(['/ordenes']);
        },
        error: (e) =>{
          console.error('Ocurrió un error al intentar actualizar: ', e);
          this.cargando.set(false);
        } 
      })
    } else{
      this.oSer.post(data).subscribe({
        next: ()=>{
          alert('La orden fue creada');
          this.router.navigate(['/ordenes']);
        },
        error: (e)=>{
          console.error('Ha ocurrido un error: ', e);
          this.cargando.set(false);
        }
      })
    }
  }

}
