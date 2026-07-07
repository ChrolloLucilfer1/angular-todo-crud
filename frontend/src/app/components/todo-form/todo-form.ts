import { Component, inject, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CreateTodoPayload, Priority } from '../../models/todo.model';

@Component({
  selector: 'app-todo-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css',
})
export class TodoForm {
  private fb = inject(FormBuilder);

  // Emits the new todo payload up to the parent, which owns the service call.
  // Keeping this component "dumb" (presentation-only) makes it easy to unit test.
  readonly createTodo = output<CreateTodoPayload>();

  readonly priorities: Priority[] = ['low', 'medium', 'high'];

  form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(200)]],
    description: ['', [Validators.maxLength(1000)]],
    priority: ['medium' as Priority, [Validators.required]],
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { title, description, priority } = this.form.value;
    this.createTodo.emit({
      title: title!.trim(),
      description: description?.trim() || '',
      priority: priority as Priority,
    });

    this.form.reset({ title: '', description: '', priority: 'medium' });
  }

  get titleControl() {
    return this.form.controls.title;
  }
}
