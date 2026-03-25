import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SellLandingComponent } from './sell-landing.component';

describe('SellLandingComponent', () => {
  let component: SellLandingComponent;
  let fixture: ComponentFixture<SellLandingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SellLandingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SellLandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
