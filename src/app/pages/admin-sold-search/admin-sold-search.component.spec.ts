import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminSoldSearchComponent } from './admin-sold-search.component';

describe('AdminSoldSearchComponent', () => {
  let component: AdminSoldSearchComponent;
  let fixture: ComponentFixture<AdminSoldSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminSoldSearchComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminSoldSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
