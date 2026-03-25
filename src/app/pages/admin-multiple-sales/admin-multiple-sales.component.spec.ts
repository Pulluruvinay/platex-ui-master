import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminMultipleSalesComponent } from './admin-multiple-sales.component';

describe('AdminMultipleSalesComponent', () => {
  let component: AdminMultipleSalesComponent;
  let fixture: ComponentFixture<AdminMultipleSalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminMultipleSalesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminMultipleSalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
