import { Component, input } from '@angular/core';
import { Alarm } from '../alarm/alarm';

@Component({
  selector: 'app-weather-control',
  imports: [Alarm],
  templateUrl: './weather-control.html',
  styleUrl: './weather-control.css',
})
export class WeatherControl {
  temperature = input.required<number>();
  isDanger = input.required<boolean>();
  raiseTemperature = input.required<() => void>();
  reduceTemperature = input.required<() => void>(); 
}
