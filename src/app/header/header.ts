import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../cart/cart.service';

@Component({
  imports: [CommonModule, FormsModule, RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private readonly cart = inject(CartService);
  private readonly router = inject(Router);
  protected readonly cartQuantity = this.cart.totalQuantity;
  protected searchTerm = '';
  menuOpen = false;

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  search(): void {
    void this.router.navigate(['/produtos'], {
      queryParams: { busca: this.searchTerm.trim() || null },
    });
  }
}
