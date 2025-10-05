import {Component, EventEmitter, Output, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-new-item',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './new-item.html',
  styleUrl: './new-item.css'
})
export class NewItem {
  @Output() close = new EventEmitter<void>();
  @Output() add = new EventEmitter<{nome: string, quantidade: number, unidade: string, categoria: string}>();
  
  enteredNome = signal('');
  enteredQuantidade = signal(1);
  enteredUnidade = signal('unidade');
  enteredCategoria = signal('');

  onCancel() {
    this.close.emit();
  }

  onSubmit() {
    this.add.emit({
      nome: this.enteredNome(),
      quantidade: this.enteredQuantidade(),
      unidade: this.enteredUnidade(),
      categoria: this.enteredCategoria()
    });
    this.close.emit();
  }
}
