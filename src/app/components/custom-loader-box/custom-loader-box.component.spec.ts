import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomLoaderBoxComponent } from './custom-loader-box.component';

describe('CustomLoaderBoxComponent', () => {
  let component: CustomLoaderBoxComponent;
  let fixture: ComponentFixture<CustomLoaderBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustomLoaderBoxComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomLoaderBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
