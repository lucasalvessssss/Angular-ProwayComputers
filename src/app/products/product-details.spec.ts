import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { CartService } from '../cart/cart.service';
import { ProductDetails } from './product-details';

describe('ProductDetails', () => {
  async function createFixture(productId: string): Promise<ComponentFixture<ProductDetails>> {
    await TestBed.configureTestingModule({
      imports: [ProductDetails],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => productId,
              },
            },
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(ProductDetails);
    fixture.detectChanges();
    return fixture;
  }

  it('should display a 404 message when the product does not exist', async () => {
    const fixture = await createFixture('999');
    expect(fixture.nativeElement.textContent).toContain('Erro 404');
  });

  it('should allow changing the quantity without going below one', async () => {
    const fixture = await createFixture('1');
    const decreaseButton = fixture.nativeElement.querySelector(
      '[aria-label="Diminuir quantidade"]',
    ) as HTMLButtonElement;
    const increaseButton = fixture.nativeElement.querySelector(
      '[aria-label="Aumentar quantidade"]',
    ) as HTMLButtonElement;
    const quantity = fixture.nativeElement.querySelector('.product-detail__quantity-value');

    expect(fixture.nativeElement.textContent).toContain('Quantidade');
    expect(quantity.textContent.trim()).toBe('1');
    expect(decreaseButton.disabled).toBe(true);

    increaseButton.click();
    fixture.detectChanges();
    expect(quantity.textContent.trim()).toBe('2');
    expect(decreaseButton.disabled).toBe(false);

    decreaseButton.click();
    fixture.detectChanges();
    expect(quantity.textContent.trim()).toBe('1');
  });

  it('should show a back link and an add-to-cart button', async () => {
    const fixture = await createFixture('1');
    const backLink = fixture.nativeElement.querySelector('.product-detail__back-link');
    const addToCartButton = fixture.nativeElement.querySelector('.product-detail__add-to-cart');

    expect(backLink.getAttribute('aria-label')).toBe('Voltar à lista de produtos');
    expect(addToCartButton.textContent).toContain('Adicionar ao carrinho');
  });

  it('should add the selected quantity to the shared cart', async () => {
    const fixture = await createFixture('1');
    const cart = TestBed.inject(CartService);
    const increaseButton = fixture.nativeElement.querySelector(
      '[aria-label="Aumentar quantidade"]',
    ) as HTMLButtonElement;

    increaseButton.click();
    fixture.detectChanges();
    fixture.nativeElement.querySelector('.product-detail__add-to-cart').click();

    expect(cart.items()[0].quantity).toBe(2);
    expect(cart.totalQuantity()).toBe(2);
  });
});
