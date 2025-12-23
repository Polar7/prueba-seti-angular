import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ValidateMutant} from './feature/mutant/validate-mutant/validate-mutant';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ValidateMutant],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('prueba-seti-angular');
}
