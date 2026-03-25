import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainNavChipsComponent } from './main-nav-chips.component';

describe('MainNavChipsComponent', () => {
  let component: MainNavChipsComponent;
  let fixture: ComponentFixture<MainNavChipsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MainNavChipsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MainNavChipsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
