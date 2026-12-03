import { TestBed } from '@angular/core/testing';
import { produtos } from '../products/produtos';
import { CartService } from './cart.service';

describe('CartService', () => {
  let cart: CartService;

  beforeEach(() => {
    cart = TestBed.inject(CartService);
  });

  it('should merge added quantities and calculate subtotal', () => {
    const product = produtos[0];

    cart.addItem(product, 2);
    cart.addItem(product, 1);

    expect(cart.items()).toEqual([{ product, quantity: 3 }]);
    expect(cart.totalQuantity()).toBe(3);
    expect(cart.subtotal()).toBe(product.preco * 3);
  });

  it('should decrease quantity to a minimum of one and remove the item on request', () => {
    const product = produtos[0];

    cart.addItem(product);
    cart.decreaseQuantity(product.id);
    expect(cart.items()[0].quantity).toBe(1);

    cart.removeItem(product.id);
    expect(cart.items()).toHaveLength(0);
    expect(cart.subtotal()).toBe(0);
  });
});
