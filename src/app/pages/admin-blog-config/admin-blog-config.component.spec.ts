import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminBlogConfigComponent } from './admin-blog-config.component';

describe('AdminBlogConfigComponent', () => {
  let component: AdminBlogConfigComponent;
  let fixture: ComponentFixture<AdminBlogConfigComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminBlogConfigComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminBlogConfigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
