import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MaterialDemo } from './components/material-demo/material-demo';
import { Counter } from "./components/counter/counter";
import { TodoAction } from "./components/todo-action/todo-action";

@Component({
  selector: 'app-root',
  imports: [
    //MaterialDemo, 
   // Counter,
    TodoAction
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular_project_2');
}
