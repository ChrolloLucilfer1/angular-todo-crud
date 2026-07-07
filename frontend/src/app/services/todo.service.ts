import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, catchError, throwError } from 'rxjs';
import { Todo, CreateTodoPayload, UpdateTodoPayload } from '../models/todo.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly apiUrl = `${environment.apiBaseUrl}/todos`;

  // Signal-based state so components can reactively render the current list
  // without manually subscribing everywhere.
  readonly todos = signal<Todo[]>([]);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  constructor(private http: HttpClient) {}

  fetchAll(): Observable<Todo[]> {
    this.loading.set(true);
    this.error.set(null);
    return this.http.get<Todo[]>(this.apiUrl).pipe(
      tap((todos) => {
        this.todos.set(todos);
        this.loading.set(false);
      }),
      catchError((err) => {
        this.loading.set(false);
        this.error.set('Failed to load todos. Is the backend running?');
        return throwError(() => err);
      })
    );
  }

  create(payload: CreateTodoPayload): Observable<Todo> {
    return this.http.post<Todo>(this.apiUrl, payload).pipe(
      tap((created) => {
        this.todos.update((current) => [created, ...current]);
      }),
      catchError((err) => {
        this.error.set('Failed to create todo.');
        return throwError(() => err);
      })
    );
  }

  update(id: string, payload: UpdateTodoPayload): Observable<Todo> {
    return this.http.put<Todo>(`${this.apiUrl}/${id}`, payload).pipe(
      tap((updated) => {
        this.todos.update((current) =>
          current.map((t) => (t._id === id ? updated : t))
        );
      }),
      catchError((err) => {
        this.error.set('Failed to update todo.');
        return throwError(() => err);
      })
    );
  }

  toggle(id: string): Observable<Todo> {
    return this.http.patch<Todo>(`${this.apiUrl}/${id}/toggle`, {}).pipe(
      tap((updated) => {
        this.todos.update((current) =>
          current.map((t) => (t._id === id ? updated : t))
        );
      }),
      catchError((err) => {
        this.error.set('Failed to toggle todo.');
        return throwError(() => err);
      })
    );
  }

  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.todos.update((current) => current.filter((t) => t._id !== id));
      }),
      catchError((err) => {
        this.error.set('Failed to delete todo.');
        return throwError(() => err);
      })
    );
  }
}
