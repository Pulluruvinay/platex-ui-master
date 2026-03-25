import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminGptComponent } from './admin-gpt.component';

describe('AdminGptComponent', () => {
  let component: AdminGptComponent;
  let fixture: ComponentFixture<AdminGptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminGptComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminGptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
