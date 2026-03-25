import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturedPlatesComponent } from './featured-plates.component';

describe('FeaturedPlatesComponent', () => {
  let component: FeaturedPlatesComponent;
  let fixture: ComponentFixture<FeaturedPlatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FeaturedPlatesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FeaturedPlatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
