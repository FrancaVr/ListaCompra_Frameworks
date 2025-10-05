import {Component, Input, Output, EventEmitter} from '@angular/core';
import {ShoppingItem} from '../shopping-item.model';

@Component({
  selector: 'app-shopping-item',
  standalone: true,
  templateUrl: './shopping-item.html',
  styleUrl: './shopping-item.css'
})
export class ShoppingItemComponent {
  @Input({required: true}) item!: ShoppingItem;
  @Output() toggle = new EventEmitter<string>();
  @Output() remove = new EventEmitter<string>();

  onToggleItem() {
    this.toggle.emit(this.item.id);
  }

  onRemoveItem() {
    this.remove.emit(this.item.id);
  }
}
