import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student';
import { Student } from '../../Models/student';
import { FormsModule } from '@angular/forms';
import { Department } from '../../Models/department';
import { DepartmentService } from '../../services/department';

import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList implements OnInit {
showModal = false;

newStudent = {
  name: '',
  email: '',
  departmentId: 1
};
  students: Student[] = [];
  departments: Department[] = [];

  selectedStudentId = 0;
isEditMode = false;

  constructor(private studentService: StudentService,
  private departmentService: DepartmentService,  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
 this.loadStudents();
  this.loadDepartments();
  }
loadDepartments() {

  this.departmentService
    .getAll()
    .subscribe(data => {

      this.departments = data;

    });
}
 loadStudents() {
  this.studentService.getAll().subscribe({
    next: (data) => {
      this.students = [...data];
            this.cdr.detectChanges();

    },
    error: (err) => {
      console.log(err);
    }
  });
}

  deleteStudent(id: number) {
    this.studentService.delete(id).subscribe(() => {
      this.loadStudents();
    });
  }

  openModal() {
  this.showModal = true;
}


addStudent() {

  if (this.isEditMode) {

    this.studentService
      .update(
        this.selectedStudentId,
        this.newStudent
      )
      .subscribe({
        next: () => {

          this.showModal = false;

          this.isEditMode = false;

          this.selectedStudentId = 0;

          this.newStudent = {
            name: '',
            email: '',
            departmentId: 1
          };

          this.loadStudents();

        },
        error: (err) => {
          console.log(err);
        }
      });

  }
  else {

    this.studentService
      .add(this.newStudent)
      .subscribe({
        next: () => {

          this.showModal = false;

          this.newStudent = {
            name: '',
            email: '',
            departmentId: 1
          };

          this.loadStudents();

        },
        error: (err) => {
          console.log(err);
        }
      });

  }
}
editStudent(student: any) {

  this.selectedStudentId = student.id;

  this.newStudent = {
    name: student.name,
    email: student.email,
    departmentId: student.departmentId
  };

  this.isEditMode = true;

  this.showModal = true;
}
closeModal() {

  this.showModal = false;

  this.isEditMode = false;

  this.selectedStudentId = 0;

  this.newStudent = {
    name: '',
    email: '',
    departmentId: 1
  };
}
}