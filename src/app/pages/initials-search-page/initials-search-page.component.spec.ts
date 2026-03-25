import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InitialsSearchPageComponent } from './initials-search-page.component';

describe('InitialsSearchPageComponent', () => {
  let component: InitialsSearchPageComponent;
  let fixture: ComponentFixture<InitialsSearchPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InitialsSearchPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InitialsSearchPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
