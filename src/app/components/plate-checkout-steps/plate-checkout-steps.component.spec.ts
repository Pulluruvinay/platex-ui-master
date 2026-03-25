import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlateCheckoutStepsComponent } from './plate-checkout-steps.component';

describe('PlateCheckoutStepsComponent', () => {
  let component: PlateCheckoutStepsComponent;
  let fixture: ComponentFixture<PlateCheckoutStepsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlateCheckoutStepsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlateCheckoutStepsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
