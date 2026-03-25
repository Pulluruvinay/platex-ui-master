import { Injectable } from '@angular/core';
import { CartItem } from '../models/cartItem';

@Injectable({ providedIn: 'root' })
export class CartService {
  public cartItems: CartItem[];

  public getCart(): CartItem[] {
    const string_cart = localStorage.getItem('cart');
    const cart = JSON.parse(string_cart) as CartItem[];
    if (cart != null) return cart;
    return [];
  }

  public addToCart(cartItem: CartItem): void {
    const cart = [];
    this.clearCart();
    cart.push(cartItem);
    var string_cart = JSON.stringify(cart);
    localStorage.setItem('cart', string_cart);
  }

  public clearCart(): void {
    localStorage.removeItem('cart');
  }
}
