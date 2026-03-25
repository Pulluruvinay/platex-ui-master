import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandingMarketWatchComponent } from './landing-market-watch.component';

describe('LandingMarketWatchComponent', () => {
  let component: LandingMarketWatchComponent;
  let fixture: ComponentFixture<LandingMarketWatchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LandingMarketWatchComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LandingMarketWatchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
