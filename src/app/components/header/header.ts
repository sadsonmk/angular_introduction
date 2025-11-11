import { Component, inject, signal } from '@angular/core';
import { Button } from "../button/button";
import { TaskFormToggleService } from '../../services/task-form-toggle-service';

@Component({
  selector: 'app-header',
  imports: [Button],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly title = signal('Task Tracker');
  private taskFormToggle = inject(TaskFormToggleService);
  addTask = signal<boolean>(false);

  toggleAddTask() {
    this.taskFormToggle.toggleForm();
    this.addTask.update(() => this.taskFormToggle.showForm());
  }
}
