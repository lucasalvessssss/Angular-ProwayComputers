import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./products/products').then((component) => component.Products),
  },
  {
    path: 'produtos',
    loadComponent: () => import('./products/products').then((component) => component.Products),
  },
  {
    path: 'produtos/:id',
    loadComponent: () => import('./products/product-details').then((component) => component.ProductDetails),
  },
  {
    path: 'carrinho',
    loadComponent: () => import('./cart/cart').then((component) => component.Cart),
  },
  {
    path: '**',
    loadComponent: () => import('./products/product-not-found').then((component) => component.ProductNotFound),
  },
];
