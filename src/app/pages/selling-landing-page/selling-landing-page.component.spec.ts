import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SellingLandingPageComponent } from './selling-landing-page.component';

describe('SellingLandingPageComponent', () => {
  let component: SellingLandingPageComponent;
  let fixture: ComponentFixture<SellingLandingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SellingLandingPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SellingLandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
