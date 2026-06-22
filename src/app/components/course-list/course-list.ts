import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CourseService } from '../../services/course';
import { DepartmentService } from '../../services/department';

import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseList implements OnInit {

  courses: any[] = [];
  departments: any[] = [];

  showModal = false;
  isEditMode = false;

  selectedCourseId = 0;

  newCourse = {
    name: '',
    departmentId: 1
  };

  constructor(
    private courseService: CourseService,
    private departmentService: DepartmentService,
      private cdr: ChangeDetectorRef

  ) {}

  ngOnInit(): void {

    this.loadCourses();
    this.loadDepartments();

  }

  loadCourses() {

    this.courseService
      .getAll()
      .subscribe(data => {

        this.courses = [...data];
      this.cdr.detectChanges();

      });
  }

  loadDepartments() {

    this.departmentService
      .getAll()
      .subscribe(data => {

        this.departments = data;

      });
  }

  openModal() {

    this.showModal = true;

  }

  closeModal() {

    this.showModal = false;

    this.isEditMode = false;

    this.selectedCourseId = 0;

    this.newCourse = {
      name: '',
      departmentId: 1
    };
  }

  saveCourse() {

    if (this.isEditMode) {

      this.courseService
        .update(
          this.selectedCourseId,
          this.newCourse
        )
        .subscribe(() => {

          this.closeModal();

          this.loadCourses();

        });

    } else {

      this.courseService
        .add(this.newCourse)
        .subscribe(() => {

          this.closeModal();

          this.loadCourses();

        });

    }
  }

  editCourse(course: any) {

    this.isEditMode = true;

    this.selectedCourseId = course.id;

    this.newCourse = {
      name: course.name,
      departmentId: course.departmentId
    };

    this.showModal = true;
  }

  deleteCourse(id: number) {

    if (confirm('Delete Course ?')) {

      this.courseService
        .delete(id)
        .subscribe(() => {

          this.loadCourses();

        });
    }
  }
}