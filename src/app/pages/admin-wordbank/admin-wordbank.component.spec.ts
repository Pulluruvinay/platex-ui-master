import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminWordbankComponent } from './admin-wordbank.component';

describe('AdminWordbankComponent', () => {
  let component: AdminWordbankComponent;
  let fixture: ComponentFixture<AdminWordbankComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminWordbankComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminWordbankComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
