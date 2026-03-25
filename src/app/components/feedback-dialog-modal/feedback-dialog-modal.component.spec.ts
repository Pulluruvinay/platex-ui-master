import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedbackDialogModalComponent } from './feedback-dialog-modal.component';

describe('FeedbackDialogModalComponent', () => {
  let component: FeedbackDialogModalComponent;
  let fixture: ComponentFixture<FeedbackDialogModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FeedbackDialogModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FeedbackDialogModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
