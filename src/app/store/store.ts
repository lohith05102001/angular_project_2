import { counterReducer } from "../reducer/counter.reducer";
import { employeesReducer } from "../reducer/employee.reducer";
import { todoReducer } from "../reducer/todo.reducer";

export const myStore = {
    count : counterReducer,
    todoReducer : todoReducer,
    employees: employeesReducer,

};