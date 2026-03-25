import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WeatherControl } from './weather-control/weather-control';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WeatherControl],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('weatherControlPanel');
  temperature = signal(30)
  isDanger = computed(() => this.temperature() > 80);
  
  raise_temperature() {    
    this.temperature.update((value) => value + 10);
  }
  
  reduce_temperature() {
    this.temperature.update((value) => value - 10);
  }
}
