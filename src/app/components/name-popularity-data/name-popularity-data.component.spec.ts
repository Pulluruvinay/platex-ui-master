import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NamePopularityDataComponent } from './name-popularity-data.component';

describe('NamePopularityDataComponent', () => {
  let component: NamePopularityDataComponent;
  let fixture: ComponentFixture<NamePopularityDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NamePopularityDataComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NamePopularityDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
