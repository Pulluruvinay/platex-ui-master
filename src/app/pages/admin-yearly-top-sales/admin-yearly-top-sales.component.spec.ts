import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminYearlyTopSalesComponent } from './admin-yearly-top-sales.component';

describe('AdminYearlyTopSalesComponent', () => {
  let component: AdminYearlyTopSalesComponent;
  let fixture: ComponentFixture<AdminYearlyTopSalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminYearlyTopSalesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminYearlyTopSalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
