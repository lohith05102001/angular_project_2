import { createAction, props } from '@ngrx/store';
import {  TodoAction } from '../components/todo-action/todo-action';

	export const addTodo = createAction('Add Todo', props<{ payload: TodoAction }>());
	export const deleteTodo = createAction('Delete Todo', props<{ id: number }>());
	export const toggleTodo = createAction('Toggle Todo', props<{ id: number }>());
