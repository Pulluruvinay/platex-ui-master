import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrackingChartComponent } from './tracking-chart.component';

describe('TrackingChartComponent', () => {
  let component: TrackingChartComponent;
  let fixture: ComponentFixture<TrackingChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TrackingChartComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TrackingChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
