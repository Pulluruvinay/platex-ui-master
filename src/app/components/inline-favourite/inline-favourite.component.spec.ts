import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InlineFavouriteComponent } from './inline-favourite.component';

describe('InlineFavouriteComponent', () => {
  let component: InlineFavouriteComponent;
  let fixture: ComponentFixture<InlineFavouriteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InlineFavouriteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InlineFavouriteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
