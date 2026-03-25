import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LargeImageModalComponent } from './large-image-modal.component';

describe('LargeImageModalComponent', () => {
  let component: LargeImageModalComponent;
  let fixture: ComponentFixture<LargeImageModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LargeImageModalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LargeImageModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
