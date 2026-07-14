import { Component, AfterViewInit, ChangeDetectorRef } from '@angular/core';import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

@Component({
    selector: 'app-users',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TableModule,
        ButtonModule,
        InputTextModule
    ],
    templateUrl: './users.html',
    styleUrl: './users.scss'
})
export class Users implements AfterViewInit {
    users: User[] = [];

    user: User = {
        id: 0,
        firstName: '',
        lastName: '',
        email: '',
        age: 0
    };
constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef
) {}

    ngAfterViewInit(): void {
        this.loadUsers();
    }

 loadUsers(): void {
    this.userService.getUsers().subscribe({
        next: (data: User[]) => {
            this.users = [...data];
            this.cdr.detectChanges();
        },
        error: (error: any) => {
            console.error('Error loading users:', error);
        }
    });
}
    addUser(): void {
        this.userService.addUser(this.user).subscribe({
            next: () => {
                this.loadUsers();
                this.resetForm();
            },
            error: (error: any) => {
                console.error('Error adding user:', error);
            }
        });
    }

    deleteUser(id: number): void {
        this.users = this.users.filter((user) => user.id !== id);
        this.cdr.detectChanges();

        this.userService.deleteUser(id).subscribe({
            next: (deleted) => {
                if (!deleted) {
                    this.loadUsers();
                }
            },
            error: (error: any) => {
                console.error('Error deleting user:', error);
                this.loadUsers();
            }
        });
    }

    resetForm(): void {
        this.user = {
            id: 0,
            firstName: '',
            lastName: '',
            email: '',
            age: 0
        };
    }
}