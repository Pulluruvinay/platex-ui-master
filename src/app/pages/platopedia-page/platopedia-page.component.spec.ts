import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlatopediaPageComponent } from './platopedia-page.component';

describe('platopediaPageComponent', () => {
  let component: PlatopediaPageComponent;
  let fixture: ComponentFixture<PlatopediaPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [platopediaPageComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(platopediaPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
