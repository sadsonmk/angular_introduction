import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

import { CdkDrag } from '@angular/cdk/drag-drop';
import { Header } from "./components/header/header";
import { Tasks } from './components/tasks/tasks';

@Component({
  selector: 'app-root',
  imports: [CdkDrag, Header, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
