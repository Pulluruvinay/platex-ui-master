import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DealerMetricsChartComponent } from './dealer-metrics-chart.component';

describe('DealerMetricsChartComponent', () => {
  let component: DealerMetricsChartComponent;
  let fixture: ComponentFixture<DealerMetricsChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DealerMetricsChartComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DealerMetricsChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
