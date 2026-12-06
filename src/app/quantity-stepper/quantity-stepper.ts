import { Component, inject, Input } from '@angular/core';
import { Store } from '../store';
import { Product } from '../models';

@Component({
  selector: 'app-quantity-stepper',
  templateUrl: './quantity-stepper.html',
})
export class QuantityStepper {
  productStore = inject(Store);

  @Input() item!: Product;
}
