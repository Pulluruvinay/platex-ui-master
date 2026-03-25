import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChartPriceHistoryComponent } from './chart-price-history.component';

describe('ChartPriceHistoryComponent', () => {
  let component: ChartPriceHistoryComponent;
  let fixture: ComponentFixture<ChartPriceHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChartPriceHistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChartPriceHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
