import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DepartmentService } from '../../services/department';
import { DegreeService } from '../../services/degree';

import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-manage-student-degrees',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-student-degrees.html',
  styleUrl: './manage-student-degrees.css'
})
export class ManageStudentDegrees implements OnInit {

  departments:any[] = [];
  courses:any[] = [];
  students:any[] = [];

  selectedDepartmentId = 0;
  selectedCourseId = 0;

  constructor(
    private departmentService: DepartmentService,
    private degreeService: DegreeService
    ,  private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.departmentService
      .getAll()
      .subscribe(data => {

        this.departments = data;
        this.cdr.detectChanges();

      });
  }

  loadCourses() {

    this.students = [];

    this.degreeService
      .getCoursesByDepartment(
        this.selectedDepartmentId
      )
      .subscribe(data => {

        this.courses = data;
              this.cdr.detectChanges();

      });
  }

  loadStudents() {

    this.degreeService
      .getStudentsByCourse(
        this.selectedCourseId
      )
      .subscribe(data => {

        this.students = data;
        this.cdr.detectChanges();

      });
  }

  saveGrades() {

    const grades =
      this.students.map(student => ({

        studentId: student.studentId,

        courseId: this.selectedCourseId,

        grade: student.grade

      }));

    this.degreeService
      .saveGrades(grades)
      .subscribe(() => {

        alert('Grades Saved');

      });
  }
}