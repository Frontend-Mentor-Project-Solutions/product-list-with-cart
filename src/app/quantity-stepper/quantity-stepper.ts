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

  updateQuantity(value: number) {
    if (Number.isFinite(value) && value > 0 && Number.isInteger(value)) {
      this.productStore.setQuantity(this.item, value);
    }
  }
}
