import { Injectable, signal, computed } from '@angular/core';
import { CartItem, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>([]);
  isOpen = signal(false);

  cartItems = this.items.asReadonly();
  totalCount = computed(() => this.items().reduce((sum, i) => sum + i.quantity, 0));
  totalPrice = computed(() =>
    this.items().reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  );

  add(product: Product): void {
    this.items.update(items => {
      const existing = items.find(i => i.product.id === product.id);
      if (existing) {
        return items.map(i =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...items, { product, quantity: 1 }];
    });
    this.isOpen.set(true);
  }

  remove(productId: number): void {
    this.items.update(items => items.filter(i => i.product.id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) { this.remove(productId); return; }
    this.items.update(items =>
      items.map(i => i.product.id === productId ? { ...i, quantity } : i)
    );
  }

  clear(): void { this.items.set([]); }

  toggleCart(): void { this.isOpen.update(v => !v); }
  openCart(): void { this.isOpen.set(true); }
  closeCart(): void { this.isOpen.set(false); }
}
