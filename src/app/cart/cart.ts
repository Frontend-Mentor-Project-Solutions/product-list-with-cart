import { Component, inject } from '@angular/core';
import { Store } from '../store';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.html',
})
export class Cart {
  cart = inject(Store);
}
