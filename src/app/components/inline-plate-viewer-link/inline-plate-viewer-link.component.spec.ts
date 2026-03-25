import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InlinePlateViewerLinkComponent } from './inline-plate-viewer-link.component';

describe('InlinePlateViewerLinkComponent', () => {
  let component: InlinePlateViewerLinkComponent;
  let fixture: ComponentFixture<InlinePlateViewerLinkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InlinePlateViewerLinkComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InlinePlateViewerLinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
