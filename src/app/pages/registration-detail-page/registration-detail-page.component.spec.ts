import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationDetailPageComponent } from './registration-detail-page.component';

describe('RegistrationDetailPageComponent', () => {
  let component: RegistrationDetailPageComponent;
  let fixture: ComponentFixture<RegistrationDetailPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RegistrationDetailPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistrationDetailPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
