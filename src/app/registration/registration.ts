import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'
@Component({
  selector: 'app-registration',
  imports: [ ReactiveFormsModule, CommonModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css'
})
export class Registration {
  constructor(private router: Router) {}  // Inject Router

  submitted = false;

  profileForm = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName:  new FormControl('', Validators.required),
    email:     new FormControl('', [Validators.required, Validators.email]),
    mobile:    new FormControl('', [Validators.required, Validators.pattern(/^\d{10}$/)]),
    password:  new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  onSubmit(): void {
    this.submitted = true;
    this.profileForm.markAllAsTouched();

    if (this.profileForm.valid) {
      console.log(this.profileForm.value.mobile);
      
      alert('Form submitted successfully!');
      // Reset the form state
  this.profileForm.reset();
  this.submitted = false;
      this.router.navigate(['/Dashboard']);

    } else {
      alert('Please fill in all fields correctly.');
    }
  }

  get f() {
    return this.profileForm.controls;
  }
}
