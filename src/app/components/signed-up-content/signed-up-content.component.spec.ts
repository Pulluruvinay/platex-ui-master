import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignedUpContentComponent } from './signed-up-content.component';

describe('SignedUpContentComponent', () => {
  let component: SignedUpContentComponent;
  let fixture: ComponentFixture<SignedUpContentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SignedUpContentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SignedUpContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
