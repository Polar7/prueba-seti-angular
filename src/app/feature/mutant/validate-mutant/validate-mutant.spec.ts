import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidateMutant } from './validate-mutant';

describe('ValidateMutant', () => {
  let component: ValidateMutant;
  let fixture: ComponentFixture<ValidateMutant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidateMutant]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidateMutant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
