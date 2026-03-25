import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatelessSearchPageComponent } from './dateless-search-page.component';

describe('DatelessSearchPageComponent', () => {
  let component: DatelessSearchPageComponent;
  let fixture: ComponentFixture<DatelessSearchPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DatelessSearchPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DatelessSearchPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
