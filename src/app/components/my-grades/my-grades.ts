import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-my-grades',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-grades.html'
})
export class MyGrades implements OnInit {

  grades:any[] = [];

  constructor(
    private studentService: StudentService,  private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

  const studentId =
    Number(localStorage.getItem('studentId'));

  console.log(studentId);

  this.studentService
    .getGrades(studentId)
    .subscribe(data => {

      console.log(data);

      this.grades = data;
            this.cdr.detectChanges();

    });
}
}