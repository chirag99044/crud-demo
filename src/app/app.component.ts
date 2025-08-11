import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { ChildFormComponent } from './child-form/child-form.component';

export interface User {
  id: number;
  name: string;
  email: string;
}
@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ChildFormComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  users: User[] = [];
  editUser: User | null = null;

  onSave(user: User) {
    if (this.editUser) {
      // Update
      const index = this.users.findIndex(u => u.id === this.editUser!.id);
      if (index > -1) this.users[index] = { ...user, id: this.editUser.id };
      this.editUser = null;
    } else {
      // Create
      user.id = new Date().getTime();
      this.users.push(user);
    }
  }

  onEdit(user: User) {
    this.editUser = { ...user };
  }

  onDelete(id: number) {
    this.users = this.users.filter(u => u.id !== id);
  }
}
