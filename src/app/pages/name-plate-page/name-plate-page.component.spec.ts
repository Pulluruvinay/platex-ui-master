import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NamePlatePageComponent } from './name-plate-page.component';

describe('DvlaSearchComponent', () => {
  let component: NamePlatePageComponent;
  let fixture: ComponentFixture<NamePlatePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NamePlatePageComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NamePlatePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
