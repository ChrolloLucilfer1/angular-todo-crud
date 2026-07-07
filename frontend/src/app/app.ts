import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TodoList } from './components/todo-list/todo-list';

@Component({
  selector: 'app-root',
  imports: [MatIconModule, TodoList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = 'Angular Todo';
}
