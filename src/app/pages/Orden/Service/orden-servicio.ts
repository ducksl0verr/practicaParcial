import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Orders } from '../Model/Orders';

@Injectable({
    providedIn: 'root'
})
export class OrdenServicio {
    private readonly API_URL= "http://localhost:3000/orders";
    private http = inject(HttpClient);

    getAll(){
        return this.http.get<Orders[]>(this.API_URL);
    }

    get(id: string){
        return this.http.get<Orders>(`${this.API_URL}/${id}`);
    }

    put(o: Orders){
        return this.http.put<Orders>(`${this.API_URL}/${o.id}`, o);
    }

    post(o: Orders){
        return this.http.post<Orders>(this.API_URL, o);
    }

    delete(id: string){
        return this.http.delete<void>(`${this.API_URL}/${id}`);
    }
}
