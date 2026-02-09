import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-todo-list',
  imports: [FormsModule, NgIf, CommonModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.scss',
})
export class TodoListComponent {
  newTodo: any;
  removeTodo(_t12: any) {
    throw new Error('Method not implemented.');
  }
  addTodo() {
    throw new Error('Method not implemented.');
  }
  tasks: string[] = [];
  newTask: string = '';

  addTask() {
    if (!this.newTask.trim()) {
      //empty ah add panama iruka we use trim
      this.newTask = '';
      return;
    }

    this.tasks.push(this.newTask);
    this.newTask = '';
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1); 
  }
}
