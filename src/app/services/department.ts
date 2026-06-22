import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private apiUrl =
    `${environment.apiUrl}/department`;

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any[]>(this.apiUrl);
  }

  add(department: any) {
    return this.http.post(this.apiUrl, department);
  }

  update(id: number, department: any) {
    return this.http.put(
      `${this.apiUrl}/${id}`,
      department
    );
  }

  delete(id: number) {
    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}