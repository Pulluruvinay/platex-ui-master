import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPlateViewerToggleComponent } from './admin-plate-viewer-toggle.component';

describe('AdminPlateViewerToggleComponent', () => {
  let component: AdminPlateViewerToggleComponent;
  let fixture: ComponentFixture<AdminPlateViewerToggleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminPlateViewerToggleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminPlateViewerToggleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
