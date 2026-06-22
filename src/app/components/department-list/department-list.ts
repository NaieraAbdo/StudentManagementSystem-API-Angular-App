import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepartmentService } from '../../services/department';

import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-department-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './department-list.html',
  styleUrl: './department-list.css'
})
export class DepartmentList implements OnInit {

  departments: any[] = [];

  showModal = false;

  isEditMode = false;

  selectedDepartmentId = 0;

  newDepartment = {
    name: ''
  };

  constructor(
    private departmentService: DepartmentService,  private cdr: ChangeDetectorRef

  ) {}

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments() {
    this.departmentService
      .getAll()
      .subscribe(data => {

        this.departments = [...data];
              this.cdr.detectChanges();


      });
  }

  openModal() {
    this.showModal = true;
  }

  closeModal() {

    this.showModal = false;

    this.isEditMode = false;

    this.selectedDepartmentId = 0;

    this.newDepartment = {
      name: ''
    };
  }

  saveDepartment() {

    if(this.isEditMode)
    {
      this.departmentService
        .update(
          this.selectedDepartmentId,
          this.newDepartment
        )
        .subscribe(() => {

          this.closeModal();

          this.loadDepartments();

        });
    }
    else
    {
      this.departmentService
        .add(this.newDepartment)
        .subscribe(() => {

          this.closeModal();

          this.loadDepartments();

        });
    }
  }

  editDepartment(dept:any) {

    this.isEditMode = true;

    this.selectedDepartmentId = dept.id;

    this.newDepartment = {
      name: dept.name
    };

    this.showModal = true;
  }

  deleteDepartment(id:number) {

    if(confirm('Delete Department ?'))
    {
      this.departmentService
        .delete(id)
        .subscribe(() => {

          this.loadDepartments();

        });
    }
  }
}