import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlateViewerPageComponent } from './plate-viewer-page.component';

describe('PlateViewerPageComponent', () => {
  let component: PlateViewerPageComponent;
  let fixture: ComponentFixture<PlateViewerPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlateViewerPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlateViewerPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
