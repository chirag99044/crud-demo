import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '../app.component';

@Component({
  selector: 'app-child-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './child-form.component.html',
  styleUrl: './child-form.component.css'
})
export class ChildFormComponent {
  @Input() selectedUser: User | null = null;
  @Output() save = new EventEmitter<User>();

  userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required]]
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedUser'] && this.selectedUser) {
      this.userForm.patchValue(this.selectedUser);
    }
  }

  submitForm() {
    if (this.userForm.valid) {
      this.save.emit(this.userForm.value);
      this.resetForm();
    }
  }

  resetForm() {
    this.userForm.reset();
  }
}
