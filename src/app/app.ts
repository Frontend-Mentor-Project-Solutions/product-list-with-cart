import { Component, inject } from '@angular/core';
import { ProductCard } from './product-card/product-card';
import { Cart } from './cart/cart';
import { Store } from './store';

@Component({
  selector: 'app-root',
  imports: [ProductCard, Cart],
  providers: [Store],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  products = inject(Store).productList;
}
