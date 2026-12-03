import { Injectable, signal, computed } from '@angular/core';
import { Product } from './models';
import productsJSON from './data.json';

@Injectable({
  providedIn: 'root',
})
export class Store {
  products = signal<Product[]>(productsJSON);
  cartItems = signal(new Map<number, Product>());
  cartList = computed(() => Array.from(this.cartItems().values()));

  setQuantity(product: Product, qty: number) {
    this.cartItems.update((items) => {
      const updatedCart = new Map(items);

      if (qty <= 0) {
        updatedCart.delete(product.id);
      } else {
        updatedCart.set(product.id, { ...product, quantity: qty });
      }

      return updatedCart;
    });
  }

  addToCart(product: Product) {
    this.setQuantity(product, 1);
  }

  removeFromCart(product: Product) {
    this.setQuantity(product, 0);
  }

  incrementQuantity(product: Product) {
    this.setQuantity(product, this.getQuantity(product) + 1);
  }

  decrementQuantity(product: Product) {
    this.setQuantity(product, this.getQuantity(product) - 1);
  }

  getQuantity(product: Product) {
    return this.cartItems().get(product.id)?.quantity ?? 0;
  }
}
