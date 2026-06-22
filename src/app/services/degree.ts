import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DegreeService {

  private apiUrl =
    `${environment.apiUrl}/degree`;

  constructor(private http: HttpClient) {}

  getCoursesByDepartment(departmentId:number) {

    return this.http.get<any[]>(
      `${this.apiUrl}/department/${departmentId}/courses`
    );
  }

  getStudentsByCourse(courseId:number) {

    return this.http.get<any[]>(
      `${this.apiUrl}/course/${courseId}/students`
    );
  }

  saveGrades(grades:any[]) {

    return this.http.put(
      this.apiUrl,
      grades
    );
  }
}