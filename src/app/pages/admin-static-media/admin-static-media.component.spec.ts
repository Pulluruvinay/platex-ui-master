import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminStaticMediaComponent } from './admin-static-media.component';

describe('AdminStaticMediaComponent', () => {
  let component: AdminStaticMediaComponent;
  let fixture: ComponentFixture<AdminStaticMediaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminStaticMediaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminStaticMediaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
