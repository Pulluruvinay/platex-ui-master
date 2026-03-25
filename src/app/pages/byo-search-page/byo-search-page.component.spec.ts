import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BYOSearchPageComponent } from './byo-search-page.component';

describe('DvlaSearchComponent', () => {
  let component: BYOSearchPageComponent;
  let fixture: ComponentFixture<BYOSearchPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BYOSearchPageComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BYOSearchPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
