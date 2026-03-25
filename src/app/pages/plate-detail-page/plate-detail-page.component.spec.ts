import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlateDetailPageComponent } from './plate-detail-page.component';

describe('PlateDetailPageComponent', () => {
  let component: PlateDetailPageComponent;
  let fixture: ComponentFixture<PlateDetailPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlateDetailPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlateDetailPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
