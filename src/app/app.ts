import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Header} from './header/header';
import {ShoppingItems} from './shopping-items/shopping-items';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, ShoppingItems],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Lista de Compras Unipar');
}
