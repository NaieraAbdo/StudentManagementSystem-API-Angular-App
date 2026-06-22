import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageStudentDegrees } from './manage-student-degrees';

describe('ManageStudentDegrees', () => {
  let component: ManageStudentDegrees;
  let fixture: ComponentFixture<ManageStudentDegrees>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageStudentDegrees],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageStudentDegrees);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
