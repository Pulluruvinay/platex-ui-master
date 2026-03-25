import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountFavouritesComponent } from './account-favourites.component';

describe('AccountFavouritesComponent', () => {
  let component: AccountFavouritesComponent;
  let fixture: ComponentFixture<AccountFavouritesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccountFavouritesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccountFavouritesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
