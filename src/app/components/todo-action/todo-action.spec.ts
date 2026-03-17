import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoAction } from './todo-action';

describe('TodoAction', () => {
  let component: TodoAction;
  let fixture: ComponentFixture<TodoAction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoAction]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoAction);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
