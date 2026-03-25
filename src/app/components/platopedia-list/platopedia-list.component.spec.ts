import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlatopediaListComponent } from './platopedia-list.component';

describe('PlatopediaListComponent', () => {
  let component: PlatopediaListComponent;
  let fixture: ComponentFixture<PlatopediaListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlatopediaListComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PlatopediaListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
