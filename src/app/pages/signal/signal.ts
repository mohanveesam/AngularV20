import { Component, OnInit, signal } from '@angular/core';
import { Commonservice, Product } from '../../services/commonservice';

@Component({
  selector: 'app-signal',
  standalone:true,
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
})
export class Signal implements OnInit {
  
  products = signal<Product[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  constructor(private cs: Commonservice) {}

  ngOnInit() {
    this.fetchProducts();
  }

   fetchProducts() {
    this.loading.set(true);

    this.cs.getProducts().subscribe({
      next: (data) => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load products');
        this.loading.set(false);
      }
    });
  }
}