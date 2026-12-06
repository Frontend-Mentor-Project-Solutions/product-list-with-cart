import { Component, inject } from '@angular/core';
import { Store } from '../store';
import { CartItem } from '../cart-item/cart-item';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.html',
  imports: [CartItem],
})
export class Cart {
  cart = inject(Store);
}
