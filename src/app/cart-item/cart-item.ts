import { Component, inject, Input } from '@angular/core';
import { Store } from '../store';
import { Product } from '../models';

@Component({
  selector: 'app-cart-item',
  templateUrl: './cart-item.html',
})
export class CartItem {
  productStore = inject(Store);

  @Input() item!: Product;
}
