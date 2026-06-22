import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { StudentService } from '../../services/student';
import { CourseService } from '../../services/course';
import { StudentCourseService } from '../../services/student-course';

import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-manage-student-courses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-student-courses.html',
  styleUrl: './manage-student-courses.css'
})
export class ManageStudentCourses implements OnInit {

  students:any[] = [];
  courses:any[] = [];
studentCoursesTable: any[] = [];

  selectedStudentId = 0;

  selectedCourses:number[] = [];

  constructor(
    private studentService: StudentService,
    private courseService: CourseService,
    private studentCourseService: StudentCourseService
  ,  private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.studentService
      .getAll()
      .subscribe(data => {

        this.students = data;
this.cdr.detectChanges();
      });

    this.courseService
      .getAll()
      .subscribe(data => {

        this.courses = data;
        this.cdr.detectChanges();

      });
      this.loadStudentsCoursesTable();
  }
  loadStudentsCoursesTable() {

  this.studentCourseService
    .getAllStudentsCourses()
    .subscribe(data => {

      this.studentCoursesTable = data;
this.cdr.detectChanges();
    });
}

  loadStudentCourses() {

    if(this.selectedStudentId == 0)
      return;

    this.studentCourseService
      .getStudentCourses(
        this.selectedStudentId
        
      )
      .subscribe(data => {

        this.selectedCourses = data;
              this.cdr.detectChanges();


      });
  }

  toggleCourse(courseId:number) {

    if(this.selectedCourses.includes(courseId))
    {
      this.selectedCourses =
        this.selectedCourses.filter(
          x => x !== courseId
        );
    }
    else
    {
      this.selectedCourses.push(courseId);
    }
  }

  saveCourses() {

    const dto = {

      studentId:
        this.selectedStudentId,

      courseIds:
        this.selectedCourses
    };

    this.studentCourseService
      .assignCourses(dto)
      .subscribe(() => {

this.loadStudentsCoursesTable();

alert('Courses Assigned');
      });
  }

  isChecked(courseId:number) {

    return this.selectedCourses.includes(courseId);
  }
}