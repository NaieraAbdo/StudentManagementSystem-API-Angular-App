import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageStudentCourses } from './manage-student-courses';

describe('ManageStudentCourses', () => {
  let component: ManageStudentCourses;
  let fixture: ComponentFixture<ManageStudentCourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageStudentCourses],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageStudentCourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
