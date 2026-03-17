import { createAction } from "@ngrx/store";

export const increment = createAction('[Counter Component] Increment'); //using create action we implemented inc,dec,reset
export const decrement = createAction('[Counter Component] Decrement');
export const reset = createAction('[Counter Component] Reset');