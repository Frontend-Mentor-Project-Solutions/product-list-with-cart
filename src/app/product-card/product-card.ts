import { Component, Input, inject } from '@angular/core';
import { Product } from '../models';
import { Store } from '../store';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
})
export class ProductCard {
  @Input() item!: Product;
  cart = inject(Store);
}
