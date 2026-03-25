import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminRecentlyAddedComponent } from './admin-recently-added.component';

describe('AdminRecentlyAddedComponent', () => {
  let component: AdminRecentlyAddedComponent;
  let fixture: ComponentFixture<AdminRecentlyAddedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminRecentlyAddedComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminRecentlyAddedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
