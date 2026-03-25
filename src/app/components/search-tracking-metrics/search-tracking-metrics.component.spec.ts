import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchTrackingMetricsComponent } from './search-tracking-metrics.component';

describe('SearchTrackingMetricsComponent', () => {
  let component: SearchTrackingMetricsComponent;
  let fixture: ComponentFixture<SearchTrackingMetricsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchTrackingMetricsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchTrackingMetricsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
