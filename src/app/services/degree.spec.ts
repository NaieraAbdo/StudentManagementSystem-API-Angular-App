import { TestBed } from '@angular/core/testing';

import { Degree } from './degree';

describe('Degree', () => {
  let service: Degree;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Degree);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
