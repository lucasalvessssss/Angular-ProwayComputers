import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from '../cart/cart.service';
import { ProductNotFound } from './product-not-found';
import { IProduto, produtos } from './produtos';

@Component({
  imports: [CommonModule, ProductNotFound, RouterLink],
  selector: 'app-product-details',
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly cart = inject(CartService);
  protected readonly produto = produtos.find(
    (product) => product.id === Number(this.route.snapshot.paramMap.get('id')),
  );
  protected quantity = 1;
  protected addedToCart = false;

  protected decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity -= 1;
    }
  }

  protected increaseQuantity(): void {
    if (this.produto && this.quantity < this.produto.quantidadeDisponivel) {
      this.quantity += 1;
    }
  }

  protected addToCart(product: IProduto): void {
    this.cart.addItem(product, this.quantity);
    this.addedToCart = true;
  }
}
