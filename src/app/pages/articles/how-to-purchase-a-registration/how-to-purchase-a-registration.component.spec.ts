import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowToPurchaseARegistrationComponent } from './how-to-purchase-a-registration.component';

describe('HowToPurchaseARegistrationComponent', () => {
  let component: HowToPurchaseARegistrationComponent;
  let fixture: ComponentFixture<HowToPurchaseARegistrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HowToPurchaseARegistrationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HowToPurchaseARegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
