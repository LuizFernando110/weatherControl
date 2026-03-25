import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeatherControl } from './weather-control';

describe('WeatherControl', () => {
  let component: WeatherControl;
  let fixture: ComponentFixture<WeatherControl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeatherControl],
    }).compileComponents();

    fixture = TestBed.createComponent(WeatherControl);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
