import { Injectable, signal, computed } from '@angular/core';
import { Product } from './models';
import productsJSON from './data.json';

@Injectable({
  providedIn: 'root',
})
export class Store {
  products = signal(new Map<number, Product>(productsJSON.map((product) => [product.id, product])));

  productList = computed(() => Array.from(this.products().values()));
  cartList = computed(() => this.productList().filter((product) => product.quantity > 0));

  quantityTotal = computed(() =>
    this.cartList().reduce((quantitySum, product) => quantitySum + product.quantity, 0),
  );

  priceTotal = computed(() =>
    this.cartList().reduce((priceSum, product) => {
      const subTotal = product.price * product.quantity;
      return priceSum + subTotal;
    }, 0),
  );

  setQuantity(product: Product, quantity: number) {
    this.products.update((products) => {
      const updatedProducts = new Map(products);

      updatedProducts.set(product.id, {
        ...product,
        quantity: Math.max(0, quantity),
      });

      return updatedProducts;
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
    return this.products().get(product.id)?.quantity ?? 0;
  }
}
