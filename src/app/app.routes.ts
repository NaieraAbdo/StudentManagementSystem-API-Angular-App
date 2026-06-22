import { Routes } from '@angular/router';

import { Login } from './components/login/login';

import { StudentList } from './components/student-list/student-list';
import { DepartmentList } from './components/department-list/department-list';
import { CourseList } from './components/course-list/course-list';
import { ManageStudentCourses } from './components/manage-student-courses/manage-student-courses';
import { ManageStudentDegrees } from './components/manage-student-degrees/manage-student-degrees';

import { MyGrades } from './components/my-grades/my-grades';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  {
    path: '',
    component: Login
  },

  {
    path: 'students',
    component: StudentList,
    canActivate: [authGuard]
  },

  {
    path: 'departments',
    component: DepartmentList,
    canActivate: [authGuard]
  },

  {
    path: 'courses',
    component: CourseList,
    canActivate: [authGuard]
  },

  {
    path: 'manage-courses',
    component: ManageStudentCourses,
    canActivate: [authGuard]
  },

  {
    path: 'manage-degrees',
    component: ManageStudentDegrees,
    canActivate: [authGuard]
  },
  {
  path:'my-grades',
  component: MyGrades,
  canActivate:[authGuard]
}

];