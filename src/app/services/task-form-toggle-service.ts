import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskFormToggleService {
  readonly showForm = signal(false);

  toggleForm() {
   this.showForm.update((prev) => !prev);
  }
}
