import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowToRetainARegistrationComponent } from './how-to-retain-a-registration.component';

describe('HowToRetainARegistrationComponent', () => {
  let component: HowToRetainARegistrationComponent;
  let fixture: ComponentFixture<HowToRetainARegistrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HowToRetainARegistrationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HowToRetainARegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
