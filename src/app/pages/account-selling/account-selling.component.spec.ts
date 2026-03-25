import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountSellingComponent } from './account-selling.component';

describe('AccountSellingComponent', () => {
  let component: AccountSellingComponent;
  let fixture: ComponentFixture<AccountSellingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccountSellingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccountSellingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
