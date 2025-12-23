import {Component, signal} from '@angular/core';
import {ValidateMutant} from './feature/mutant/validate-mutant/validate-mutant';

@Component({
  selector: 'app-root',
  imports: [ValidateMutant],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('prueba-seti-angular');
}
