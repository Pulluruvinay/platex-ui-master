import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuickSignUpModalComponent } from './quick-sign-up-modal.component';

describe('QuickSignUpModalComponent', () => {
  let component: QuickSignUpModalComponent;
  let fixture: ComponentFixture<QuickSignUpModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ QuickSignUpModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(QuickSignUpModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
