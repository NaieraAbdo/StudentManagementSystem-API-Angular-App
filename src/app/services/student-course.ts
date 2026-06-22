import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StudentCourseService {

  private apiUrl =
    `${environment.apiUrl}/studentcourse`;

  constructor(private http: HttpClient) {}

  getStudentCourses(studentId:number) {

    return this.http.get<number[]>(
      `${this.apiUrl}/${studentId}`
    );
  }

  assignCourses(data:any) {

    return this.http.post(
      this.apiUrl,
      data
    );
  }
  getAllStudentsCourses() {

  return this.http.get<any[]>(
    `${this.apiUrl}/all`
  );
}
}