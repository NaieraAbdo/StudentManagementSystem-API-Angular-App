import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  private apiUrl =
    `${environment.apiUrl}/course`;

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any[]>(this.apiUrl);
  }

  add(course:any) {
    return this.http.post(
      this.apiUrl,
      course
    );
  }

  update(id:number, course:any) {
    return this.http.put(
      `${this.apiUrl}/${id}`,
      course
    );
  }

  delete(id:number) {
    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}