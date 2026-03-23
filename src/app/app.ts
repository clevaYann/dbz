import { Component, signal } from '@angular/core';
import { Character } from './characteres/charactere';


@Component({
  selector: 'app-root',
  imports: [ Character],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dbz');
}
