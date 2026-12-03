import { Component, Input, inject } from '@angular/core';
import { QuantityStepper } from '../quantity-stepper/quantity-stepper';
import { Product } from '../models';
import { Store } from '../store';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  imports: [QuantityStepper],
})
export class ProductCard {
  @Input() item!: Product;
  cart = inject(Store);
}
