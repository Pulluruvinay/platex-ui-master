import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HowToTransferARegistrationComponent } from './how-to-transfer-a-registration.component';

describe('HowToTransferARegistrationComponent', () => {
  let component: HowToTransferARegistrationComponent;
  let fixture: ComponentFixture<HowToTransferARegistrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HowToTransferARegistrationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HowToTransferARegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
