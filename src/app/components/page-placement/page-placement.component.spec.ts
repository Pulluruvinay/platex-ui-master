import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagePlacementComponent } from './page-placement.component';

describe('PagePlacementComponent', () => {
  let component: PagePlacementComponent;
  let fixture: ComponentFixture<PagePlacementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PagePlacementComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PagePlacementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
