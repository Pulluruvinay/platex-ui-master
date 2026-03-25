import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialOfferSectionComponent } from './special-offer-section.component';

describe('SpecialOfferSectionComponent', () => {
  let component: SpecialOfferSectionComponent;
  let fixture: ComponentFixture<SpecialOfferSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpecialOfferSectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpecialOfferSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
