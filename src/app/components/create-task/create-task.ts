import { Component, inject, output, computed} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { Task } from '../../task';
import { TaskFormToggleService } from '../../services/task-form-toggle-service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-create-task',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create-task.html',
  styleUrl: './create-task.css',
})
export class CreateTask {
  taskFormToggle = inject(TaskFormToggleService);
  addTaskForm = new FormGroup({
    text: new FormControl('', [Validators.required, Validators.minLength(6)]),
    day: new FormControl('', [Validators.required, Validators.minLength(4)]),
    reminder: new FormControl(false)
  });
  openForm = computed(() => this.taskFormToggle.showForm());
  onAddNewTask = output<Task>();

  addTask() {
    let newTask = {
      text: this.addTaskForm.value.text!,
      day: this.addTaskForm.value.day!,
      reminder: this.addTaskForm.value.reminder ?? false,
    }
    this.onAddNewTask.emit(newTask);
    this.addTaskForm.reset();
  }
}
