import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CompoComponent } from './compo/compo.component';
import { CalculatorComponent } from './calculator/calculator.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CalculatorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = "coders";
  appMessage = "TITLE FROM APP COMPONENT"
  sum: number = 0;

  getSum(e: number){
    this.sum = e;
  }
}
