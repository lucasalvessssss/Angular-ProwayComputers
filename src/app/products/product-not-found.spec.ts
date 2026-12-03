import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductNotFound } from './product-not-found';

describe('ProductNotFound', () => {
  let fixture: ComponentFixture<ProductNotFound>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductNotFound],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductNotFound);
    fixture.detectChanges();
  });

  it('should display the product not found message', () => {
    expect(fixture.nativeElement.textContent).toContain('Produto não encontrado');
  });
});
