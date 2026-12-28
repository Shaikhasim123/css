
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  message = '';

  departments = [
    'Computer Science',
    'Information Technology',
    'Mechanical',
    'Civil',
    'Electronics'
  ];

  onSubmit(form: any) {
    if (form.valid) {
      this.message = 'Registration Successful!';
      console.log(form.value);
    }
  }

  onCancel(form: any) {
    form.resetForm();
    this.message = '';
  }
}
