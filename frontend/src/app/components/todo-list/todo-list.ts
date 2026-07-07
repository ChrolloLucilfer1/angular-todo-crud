import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { TodoService } from '../../services/todo.service';
import { TodoForm } from '../todo-form/todo-form';
import { TodoItem } from '../todo-item/todo-item';
import { CreateTodoPayload, UpdateTodoPayload } from '../../models/todo.model';

type FilterMode = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-todo-list',
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatButtonToggleModule,
    MatIconModule,
    TodoForm,
    TodoItem,
  ],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList implements OnInit {
  readonly filter = signal<FilterMode>('all');

  // Computed signal derives the filtered view from the service's todos signal
  // and the local filter signal — recalculates automatically when either changes.
  readonly filteredTodos = computed(() => {
    const todos = this.todoService.todos();
    const mode = this.filter();
    if (mode === 'active') return todos.filter((t) => !t.completed);
    if (mode === 'completed') return todos.filter((t) => t.completed);
    return todos;
  });

  readonly remainingCount = computed(
    () => this.todoService.todos().filter((t) => !t.completed).length
  );

  constructor(public todoService: TodoService) {}

  ngOnInit(): void {
    this.todoService.fetchAll().subscribe();
  }

  onCreate(payload: CreateTodoPayload): void {
    this.todoService.create(payload).subscribe();
  }

  onToggle(id: string): void {
    this.todoService.toggle(id).subscribe();
  }

  onDelete(id: string): void {
    this.todoService.delete(id).subscribe();
  }

  onUpdate(event: { id: string; payload: UpdateTodoPayload }): void {
    this.todoService.update(event.id, event.payload).subscribe();
  }

  setFilter(mode: FilterMode): void {
    this.filter.set(mode);
  }
}
