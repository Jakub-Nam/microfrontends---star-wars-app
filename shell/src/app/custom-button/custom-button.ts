import { Component, input } from '@angular/core';

@Component({
  selector: 'app-custom-button',
  standalone: true,        
  imports: [], 
  template: `
    <button class="custom-button">
      {{ label() }}
    </button>
  `,
  styleUrl: './custom-button.scss'
})
export class CustomButtonComponent {
  public label = input('Click me');
}