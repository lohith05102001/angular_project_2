import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { deleteTodo, toggleTodo } from '../../actions/todo.action';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-todo-action',
  imports: [CommonModule],
  templateUrl: './todo-action.html',
  styleUrl: './todo-action.css',
})
export class TodoAction {
   todos$: Observable<any> | undefined;
  constructor(private store: Store) {
    this.todos$ = this.store.select((state: any) => state.todoReducer);
  }
  deleteMyTodo(id: number) {
    this.store.dispatch(deleteTodo({ id: id }));
  }
  toggleMyTodo(id: number) {
    this.store.dispatch(toggleTodo({ id: id }));
  }
  


}
