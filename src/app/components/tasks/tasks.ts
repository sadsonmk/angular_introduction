import { Component, inject, OnInit, signal } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { Task } from '../../task';
import { TaskItem } from '../task-item/task-item';
import { CreateTask } from "../create-task/create-task";

@Component({
  selector: 'app-tasks',
  imports: [TaskItem, CreateTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  private taskService = inject(TaskService);
  tasks = signal<Task[]>([]);

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getAllTasks().subscribe((todos) => (
      this.tasks.set(todos)
    ));   
  }
 deleteTask(task: Task) {
  this.taskService.deleteTask(task).subscribe(() => {
    this.tasks.update((prevTasks) =>
      prevTasks.filter((t) => t.id !== task.id)
    );
  });
 }

 toggleTask(task: Task){
  task.reminder = !task.reminder;
  this.taskService.updateTaskReminder(task).subscribe();
 }

 addTask(task: Task) {
  const newTask = {...task, id: Date.now()}
  this.taskService.addTasks(newTask).subscribe((task) => (this.tasks.update(
    (prevTasks) => [...prevTasks, task]
  )))
 }
}
