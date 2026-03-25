import { Component, computed, input, signal } from '@angular/core';

@Component({
  selector: 'app-alarm',
  imports: [],
  templateUrl: './alarm.html',
  styleUrl: './alarm.css',
})
export class Alarm {
  temperatureValue = input.required<number>();
  isDanger = computed(() => this.temperatureValue() > 80);
}
