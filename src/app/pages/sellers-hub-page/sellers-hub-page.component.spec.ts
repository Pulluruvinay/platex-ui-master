import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SellersHubPageComponent } from './sellers-hub-page.component';

describe('SellersHubPageComponent', () => {
  let component: SellersHubPageComponent;
  let fixture: ComponentFixture<SellersHubPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SellersHubPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SellersHubPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
