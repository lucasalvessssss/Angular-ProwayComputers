import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { produtos } from './produtos';
import { ProductNotFound } from './product-not-found';

@Component({
  imports: [CommonModule, ProductNotFound, RouterLink],
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  private readonly route = inject(ActivatedRoute);
  protected readonly searchTerm = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('busca')?.trim() ?? '')),
    { initialValue: '' },
  );
  protected readonly productos = toSignal(
    this.route.queryParamMap.pipe(
      map((params) => {
        const searchTerm = params.get('busca')?.trim().toLocaleLowerCase('pt-BR') ?? '';
        return searchTerm
          ? produtos.filter((product) =>
              product.descricao.toLocaleLowerCase('pt-BR').includes(searchTerm),
            )
          : produtos;
      }),
    ),
    { initialValue: produtos },
  );
}
