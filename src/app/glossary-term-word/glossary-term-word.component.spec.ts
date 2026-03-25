import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GlossaryTermWordComponent } from './glossary-term-word.component';

describe('GlossaryTermWordComponent', () => {
  let component: GlossaryTermWordComponent;
  let fixture: ComponentFixture<GlossaryTermWordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GlossaryTermWordComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GlossaryTermWordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
