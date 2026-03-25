import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DvlaAuctionPageComponent } from './dvla-auction-page.component';

describe('DvlaAuctionPageComponent', () => {
  let component: DvlaAuctionPageComponent;
  let fixture: ComponentFixture<DvlaAuctionPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DvlaAuctionPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DvlaAuctionPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
