import { Component } from '@angular/core';
import { ShoppingItemsService } from './shopping-item.service';
import { ShoppingItemComponent } from './shopping-item/shopping-item';
import { NewItem } from './new-item/new-item';

@Component({
  selector: 'app-shopping-items',
  standalone: true,
  imports: [
    ShoppingItemComponent,
    NewItem
  ],
  templateUrl: './shopping-items.html',
  styleUrl: './shopping-items.css'
})
export class ShoppingItems {
  isAddingItem = false;
  filter = 'all';

  constructor(private shoppingItemsService: ShoppingItemsService) {}

  get items() {
    if (this.filter === 'pending') {
      return this.shoppingItemsService.getPendingItems();
    } else if (this.filter === 'purchased') {
      return this.shoppingItemsService.getPurchasedItems();
    }
    return this.shoppingItemsService.getAllItems();
  }

  get pendingCount() {
    return this.shoppingItemsService.getPendingCount();
  }

  get purchasedCount() {
    return this.shoppingItemsService.getPurchasedCount();
  }

  onStartAddItem() {
    this.isAddingItem = true;
  }

  onCloseAddItem() {
    this.isAddingItem = false;
  }

  onAddItem(itemData: { nome: string; quantidade: number; unidade: string; categoria: string }) {
    this.shoppingItemsService.addItem(itemData);
    this.isAddingItem = false;
  }

  onToggleItem(id: string) {
    this.shoppingItemsService.toggleItem(id);
  }

  onRemoveItem(id: string) {
    this.shoppingItemsService.removeItem(id);
  }

  onFilterChange(filter: string) {
    this.filter = filter;
  }
}
