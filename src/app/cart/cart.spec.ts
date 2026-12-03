import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { produtos } from '../products/produtos';
import { CartService } from './cart.service';
import { Cart } from './cart';

describe('Cart', () => {
  let fixture: ComponentFixture<Cart>;
  let cart: CartService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cart],
      providers: [provideRouter([])],
    }).compileComponents();

    cart = TestBed.inject(CartService);
    fixture = TestBed.createComponent(Cart);
  });

  it('should show cart items and an evident subtotal', () => {
    cart.addItem(produtos[0], 2);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(produtos[0].descricao);
    expect(fixture.nativeElement.querySelector('.cart-subtotal strong').textContent).toContain(
      '878,00',
    );
  });

  it('should remove an item from the cart', () => {
    cart.addItem(produtos[0]);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.cart-item__remove').click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Seu carrinho está vazio.');
  });

  it('should finalize the purchase, clear the cart, and navigate to products', () => {
    cart.addItem(produtos[0]);
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => undefined);
    fixture.detectChanges();

    fixture.nativeElement.querySelector('.cart-checkout__button').click();

    expect(alertSpy).toHaveBeenCalledWith('Compra finalizada com sucesso!');
    expect(cart.items()).toEqual([]);
    expect(navigateSpy).toHaveBeenCalledWith(['/produtos']);
  });
});
