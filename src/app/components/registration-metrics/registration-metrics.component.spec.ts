import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationMetricsComponent } from './registration-metrics.component';

describe('RegistrationMetricsComponent', () => {
  let component: RegistrationMetricsComponent;
  let fixture: ComponentFixture<RegistrationMetricsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RegistrationMetricsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RegistrationMetricsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
