import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlateInfoPanelComponent } from './plate-info-panel.component';

describe('PlateInfoPanelComponent', () => {
  let component: PlateInfoPanelComponent;
  let fixture: ComponentFixture<PlateInfoPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlateInfoPanelComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlateInfoPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
