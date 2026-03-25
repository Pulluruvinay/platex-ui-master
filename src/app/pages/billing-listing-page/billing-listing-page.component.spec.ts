import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillingListingPageComponent } from './billing-listing-page.component';

describe('BillingListingPageComponent', () => {
  let component: BillingListingPageComponent;
  let fixture: ComponentFixture<BillingListingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BillingListingPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BillingListingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
