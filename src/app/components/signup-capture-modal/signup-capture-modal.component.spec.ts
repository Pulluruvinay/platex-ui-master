import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignupCaptureModalComponent } from './signup-capture-modal.component';

describe('SignupCaptureModalComponent', () => {
  let component: SignupCaptureModalComponent;
  let fixture: ComponentFixture<SignupCaptureModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SignupCaptureModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SignupCaptureModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
