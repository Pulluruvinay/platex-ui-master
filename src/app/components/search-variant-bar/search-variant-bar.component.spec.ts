import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchVariantBarComponent } from './search-variant-bar.component';

describe('SearchVariantBarComponent', () => {
  let component: SearchVariantBarComponent;
  let fixture: ComponentFixture<SearchVariantBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchVariantBarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchVariantBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
