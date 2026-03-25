import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TpSellersComponent } from './tp-sellers.component';

describe('TpSellersComponent', () => {
  let component: TpSellersComponent;
  let fixture: ComponentFixture<TpSellersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TpSellersComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TpSellersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
