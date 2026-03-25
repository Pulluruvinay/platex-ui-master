import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketWatchPageComponent } from './market-watch-page.component';

describe('MarketWatchPageComponent', () => {
  let component: MarketWatchPageComponent;
  let fixture: ComponentFixture<MarketWatchPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarketWatchPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketWatchPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
