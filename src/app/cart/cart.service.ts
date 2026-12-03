import { computed, Injectable, signal } from '@angular/core';
import { IProduto } from '../products/produtos';

export interface CartItem {
  product: IProduto;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly cartItems = signal<CartItem[]>([]);
  readonly items = this.cartItems.asReadonly();
  readonly totalQuantity = computed(() =>
    this.cartItems().reduce((total, item) => total + item.quantity, 0),
  );
  readonly subtotal = computed(() =>
    this.cartItems().reduce((total, item) => total + item.product.preco * item.quantity, 0),
  );

  addItem(product: IProduto, quantity = 1): void {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new RangeError('Cart item quantity must be a positive integer.');
    }

    this.cartItems.update((items) => {
      const existingItem = items.find((item) => item.product.id === product.id);
      const quantityInCart = existingItem?.quantity ?? 0;

      if (quantityInCart + quantity > product.quantidadeDisponivel) {
        throw new RangeError('Cart item quantity exceeds available stock.');
      }

      if (existingItem) {
        return items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...items, { product, quantity }];
    });
  }

  increaseQuantity(productId: number): void {
    this.cartItems.update((items) =>
      items.map((item) =>
        item.product.id === productId &&
        item.quantity < item.product.quantidadeDisponivel
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }

  decreaseQuantity(productId: number): void {
    this.cartItems.update((items) =>
      items.map((item) =>
        item.product.id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  }

  removeItem(productId: number): void {
    this.cartItems.update((items) => items.filter((item) => item.product.id !== productId));
  }

  clear(): void {
    this.cartItems.set([]);
  }
}
