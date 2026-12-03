import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { produtos } from './produtos';
import { Products } from './products';

describe('Products', () => {
  let fixture: ComponentFixture<Products>;
  let queryParamMap: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  beforeEach(async () => {
    queryParamMap = new BehaviorSubject(convertToParamMap({}));
    await TestBed.configureTestingModule({
      imports: [Products],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { queryParamMap: queryParamMap.asObservable() } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Products);
    fixture.detectChanges();
  });

  it('should render every product from the product data', () => {
    const cards = fixture.nativeElement.querySelectorAll('.product-list__card');

    expect(cards.length).toBe(produtos.length);
    expect(fixture.nativeElement.textContent).toContain(produtos[0].descricao);
  });

  it('should display the discount percentage when provided', () => {
    const discount = fixture.nativeElement.querySelector('.product-item__discount');

    expect(discount?.textContent).toContain(`${produtos[1].desconto}% OFF`);
  });

  it('should filter products by a case-insensitive search term', () => {
    queryParamMap.next(convertToParamMap({ busca: 'MOUSE' }));
    fixture.detectChanges();

    const matchingProducts = produtos.filter((product) =>
      product.descricao.toLocaleLowerCase('pt-BR').includes('mouse'),
    );
    const cards = fixture.nativeElement.querySelectorAll('.product-list__card');

    expect(cards.length).toBe(matchingProducts.length);
    expect(fixture.nativeElement.textContent).toContain(matchingProducts[0].descricao);
  });

  it('should show a message when the search has no matches', () => {
    queryParamMap.next(convertToParamMap({ busca: 'produto inexistente' }));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.product-search-empty')).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Nenhum produto encontrado');
  });
});
