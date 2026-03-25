import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompareLoaderComponent } from './compare-loader.component';

describe('CompareLoaderComponent', () => {
  let component: CompareLoaderComponent;
  let fixture: ComponentFixture<CompareLoaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CompareLoaderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompareLoaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
