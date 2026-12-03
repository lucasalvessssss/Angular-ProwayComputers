import { NgFor, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from './cart.service';

@Component({
  imports: [NgFor, NgIf, RouterLink],
  selector: 'app-cart',
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  private readonly cart = inject(CartService);
  private readonly router = inject(Router);
  private readonly currencyFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
  protected readonly items = this.cart.items;
  protected readonly subtotal = this.cart.subtotal;

  protected formatCurrency(value: number): string {
    return this.currencyFormatter.format(value);
  }

  protected increaseQuantity(productId: number): void {
    this.cart.increaseQuantity(productId);
  }

  protected decreaseQuantity(productId: number): void {
    this.cart.decreaseQuantity(productId);
  }

  protected removeItem(productId: number): void {
    this.cart.removeItem(productId);
  }

  protected finalizePurchase(): void {
    this.cart.clear();
    window.alert('Compra finalizada com sucesso!');
    void this.router.navigate(['/produtos']);
  }
}
