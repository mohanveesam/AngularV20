import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Chatservice {
  // India GDP data (Year vs Value)
  private apiUrl =
    'https://api.worldbank.org/v2/country/IN/indicator/NY.GDP.MKTP.CD?format=json';
    
      // ✅ BehaviorSubject holds latest value
  private salesSubject = new BehaviorSubject<any[]>([]);

  // ✅ Public observable for components
  public sales$ = this.salesSubject.asObservable();

  constructor(private http: HttpClient) {}

fetchSalesData(): void {
    this.http.get<any[]>(this.apiUrl).pipe(
      map(response => {
        const data = response[1];

        return data
          .filter((item: any) => item.value !== null)
          .slice(0, 10)
          .map((item: any) => ({
            year: item.date,
            sales: item.value
          }))
          .reverse();
      })
    ).subscribe({
      next: (formattedData) => {
        this.salesSubject.next(formattedData); // 🔥 push data
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }
}