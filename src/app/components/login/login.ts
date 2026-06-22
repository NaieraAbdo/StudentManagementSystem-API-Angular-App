import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  username = '';
  password = '';

  constructor(private router: Router) {}

 login() {

  if (
    this.username === 'admin' &&
    this.password === '123'
  ) {

    localStorage.setItem(
      'isLoggedIn',
      'true'
    );

    localStorage.setItem(
      'role',
      'Admin'
    );

    this.router.navigate(['/students']);

    return;
  }

  if (
    this.username === 'ahmed@gmail.com' &&
    this.password === '123'
  ) {

    localStorage.setItem(
      'isLoggedIn',
      'true'
    );

    localStorage.setItem(
      'role',
      'Student'
    );

    localStorage.setItem(
      'studentId',
      '1'
    );

    this.router.navigate(['/my-grades']);

    return;
  }

  if (
    this.username === 'sara@gmail.com' &&
    this.password === '123'
  ) {

    localStorage.setItem(
      'isLoggedIn',
      'true'
    );

    localStorage.setItem(
      'role',
      'Student'
    );

    localStorage.setItem(
      'studentId',
      '2'
    );

    this.router.navigate(['/my-grades']);

    return;
  }

  alert('Invalid Login');
}
}