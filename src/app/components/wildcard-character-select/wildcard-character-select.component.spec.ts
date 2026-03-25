import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WildcardCharacterSelectComponent } from './wildcard-character-select.component';

describe('WildcardCharacterSelectComponent', () => {
  let component: WildcardCharacterSelectComponent;
  let fixture: ComponentFixture<WildcardCharacterSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WildcardCharacterSelectComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WildcardCharacterSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
