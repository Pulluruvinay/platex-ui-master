import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlateSellerRowComponent } from './plate-seller-row.component';

describe('PlateSellerRowComponent', () => {
  let component: PlateSellerRowComponent;
  let fixture: ComponentFixture<PlateSellerRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlateSellerRowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlateSellerRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
