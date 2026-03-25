import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartPriceDataComponent } from './chart-price-data.component';

describe('ChartPriceDataComponent', () => {
  let component: ChartPriceDataComponent;
  let fixture: ComponentFixture<ChartPriceDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChartPriceDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChartPriceDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
