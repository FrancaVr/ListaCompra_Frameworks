import {Injectable} from '@angular/core';
import {NewShoppingItemData} from './shopping-item.model';

@Injectable({providedIn: 'root'})
export class ShoppingItemsService {

  private items = [
    {
      id: 'i1',
      nome: 'Leite',
      quantidade: 2,
      unidade: 'litros',
      categoria: 'Laticínios',
      comprado: false,
    },
    {
      id: 'i2',
      nome: 'Pão',
      quantidade: 1,
      unidade: 'unidade',
      categoria: 'Padaria',
      comprado: true,
    },
    {
      id: 'i3',
      nome: 'Maçã',
      quantidade: 6,
      unidade: 'unidades',
      categoria: 'Frutas',
      comprado: false,
    },
  ];

  constructor() {
    const items = localStorage.getItem('shopping-items');
    if (items) {
      this.items = JSON.parse(items);
    }
  }

  getAllItems() {
    return this.items;
  }

  getPendingItems() {
    return this.items.filter(item => !item.comprado);
  }

  getPurchasedItems() {
    return this.items.filter(item => item.comprado);
  }

  getPendingCount() {
    return this.items.filter(item => !item.comprado).length;
  }

  getPurchasedCount() {
    return this.items.filter(item => item.comprado).length;
  }

  addItem(itemData: NewShoppingItemData) {
    this.items.push({
      id: Math.random().toString(),
      nome: itemData.nome,
      quantidade: itemData.quantidade,
      unidade: itemData.unidade,
      categoria: itemData.categoria,
      comprado: false
    });

    this.saveItems();
  }

  private saveItems() {
    localStorage.setItem('shopping-items', JSON.stringify(this.items));
  }

  removeItem(id: string) {
    this.items = this.items.filter(item => item.id !== id);
    this.saveItems();
  }

  toggleItem(id: string) {
    const item = this.items.find(item => item.id === id);
    if (item) {
      item.comprado = !item.comprado;
      this.saveItems();
    }
  }

}
