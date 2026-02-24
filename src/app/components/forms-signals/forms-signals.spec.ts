import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormsSignals } from './forms-signals';

describe('FormsSignals', () => {
  let component: FormsSignals;
  let fixture: ComponentFixture<FormsSignals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsSignals]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormsSignals);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
