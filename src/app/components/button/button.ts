import { Component, EventEmitter, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  imports: [CommonModule],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  text = input<string>()
  color = input<string>()
  btnClick = output<void>();

  onPress() {
    this.btnClick.emit();
  }
}
