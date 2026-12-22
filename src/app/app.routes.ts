import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { OrdenFormulario } from './pages/Orden/orden-formulario/orden-formulario';
import { OrdenLista } from './pages/Orden/orden-lista/orden-lista';
import { OrdenDetalle } from './pages/Orden/orden-detalle/orden-detalle';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'ordenes',
        pathMatch: 'full'
    },
    {
        path: 'formulario',
        component: OrdenFormulario
    },
    {
        path: 'formulario/:id',
        component: OrdenFormulario
    },
    {
        path: 'ordenes',
        component: OrdenLista
    },
    {
        path: "orden/:id",
        component: OrdenDetalle
    },
    {
        path: '**',
        redirectTo: ''
    }
];
