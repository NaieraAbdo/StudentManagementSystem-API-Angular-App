import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../Models/student';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = `${environment.apiUrl}/student`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  add(student: any) {
  return this.http.post(this.apiUrl, student);
}

update(id: number, student: any) {
  return this.http.put(`${this.apiUrl}/${id}`, student);
}
getGrades(studentId:number) {

  return this.http.get<any[]>(
    `${this.apiUrl}/${studentId}/grades`
  );
}
}
