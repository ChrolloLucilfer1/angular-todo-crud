import { Component, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Todo, UpdateTodoPayload } from '../../models/todo.model';

@Component({
  selector: 'app-todo-item',
  imports: [
    CommonModule,
    FormsModule,
    MatCheckboxModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
  // `input()` / `output()` are Angular's newer signal-based component I/O API
  // (the direct equivalent of React props + callback props).
  readonly todo = input.required<Todo>();
  readonly toggleTodo = output<string>();
  readonly deleteTodo = output<string>();
  readonly updateTodo = output<{ id: string; payload: UpdateTodoPayload }>();

  readonly isEditing = signal(false);
  editTitle = '';
  editDescription = '';

  startEdit(): void {
    this.editTitle = this.todo().title;
    this.editDescription = this.todo().description || '';
    this.isEditing.set(true);
  }

  cancelEdit(): void {
    this.isEditing.set(false);
  }

  saveEdit(): void {
    const trimmedTitle = this.editTitle.trim();
    if (!trimmedTitle) return;

    this.updateTodo.emit({
      id: this.todo()._id!,
      payload: {
        title: trimmedTitle,
        description: this.editDescription.trim(),
        completed: this.todo().completed,
        priority: this.todo().priority,
      },
    });
    this.isEditing.set(false);
  }

  onToggle(): void {
    this.toggleTodo.emit(this.todo()._id!);
  }

  onDelete(): void {
    this.deleteTodo.emit(this.todo()._id!);
  }

  priorityColor(): string {
    switch (this.todo().priority) {
      case 'high':
        return 'warn';
      case 'medium':
        return 'accent';
      default:
        return 'primary';
    }
  }
}
