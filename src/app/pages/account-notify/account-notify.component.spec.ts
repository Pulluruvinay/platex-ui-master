import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountNotifyComponent } from './account-notify.component';

describe('AccountNotifyComponent', () => {
  let component: AccountNotifyComponent;
  let fixture: ComponentFixture<AccountNotifyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccountNotifyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccountNotifyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
