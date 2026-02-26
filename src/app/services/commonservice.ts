import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Commonservice {
  constructor(private http:HttpClient){
  }

  private url = 'https://jsonplaceholder.typicode.com/users'


}
