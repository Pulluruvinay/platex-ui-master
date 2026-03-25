import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewReleaseSearchComponent } from './new-release-search.component';

describe('NewReleaseSearchComponent', () => {
  let component: NewReleaseSearchComponent;
  let fixture: ComponentFixture<NewReleaseSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewReleaseSearchComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewReleaseSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
