import { counterReducer } from "../actions/counter.reducer";
import { todoReducer } from "../actions/todo.reducer";

export const myStore = {
    count : counterReducer,
    todoReducer : todoReducer

};