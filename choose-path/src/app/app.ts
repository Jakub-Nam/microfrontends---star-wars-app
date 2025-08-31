import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('choose-path');
    protected buttonComponent = new Promise<any>((resolve) => {
    // import('shell/CustomButton').then((mod) => {
    //   console.log('xxx', mod);
    //   resolve(mod.CustomButton);
    // }).catch((err) => {
    //   console.error('Failed to load CustomButtonComponent', err);
    // });
  });
}
