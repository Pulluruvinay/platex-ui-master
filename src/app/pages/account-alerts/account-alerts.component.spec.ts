import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountAlertsComponent } from './account-alerts.component';

describe('AccountAlertsComponent', () => {
  let component: AccountAlertsComponent;
  let fixture: ComponentFixture<AccountAlertsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccountAlertsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccountAlertsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
