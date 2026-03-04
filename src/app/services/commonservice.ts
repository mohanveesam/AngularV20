import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}
@Injectable({
  providedIn: 'root',
})
export class Commonservice {
  constructor(private http:HttpClient){
  }

  private usersapi = 'https://jsonplaceholder.typicode.com/users'

  private productapi = 'https://fakestoreapi.com/products';

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.productapi);
  }
}
