import { Component, input, output } from '@angular/core';
import { Task } from '../../task';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-task-item',
  imports: [MatIconModule],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css',
})
export class TaskItem {
  task = input<Task>()
  onDeleteTask = output<Task>()
  onToggleTask = output<Task>()
  
  onDelete(task: Task) {
    this.onDeleteTask.emit(task);
  }
  onToggle(task: Task) {
    this.onToggleTask.emit(task);
  }
}
