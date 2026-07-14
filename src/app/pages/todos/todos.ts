import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { User } from '@/app/models/user';
import { ToDo } from '@/app/models/todo';
import { TodoService } from '@/app/services/todo.service';
import { UserService } from '@/app/services/user.service';
import { TodoBoard } from '../todo-board/todo-board';

@Component({
    selector: 'app-todos',
    imports: [FormsModule, ButtonModule, SelectModule, ToastModule, TodoBoard],
    templateUrl: './todos.html',
    styleUrl: './todos.scss',
    providers: [MessageService]
})
export class Todos implements OnInit {
    users: User[] = [];
    selectedUserId: number | null = null;
    todos = signal<ToDo[]>([]);
    isLoading = false;

    constructor(
        private todoService: TodoService,
        private userService: UserService,
        private messageService: MessageService
    ) {}

    ngOnInit() {
        this.loadUsers();
    }

    loadUsers() {
        this.userService.getUsers().subscribe({
            next: (users) => {
                this.users = users;
            },
            error: (err) => {
                console.error('USERS API ERROR:', err);
            }
        });
    }

    loadTodos() {
        if (!this.selectedUserId) {
            this.todos.set([]);
            return;
        }

        this.isLoading = true;

        this.todoService.getByUserId(this.selectedUserId).subscribe({
            next: (todos) => {
                this.todos.set(todos);
                this.isLoading = false;
            },
            error: (err) => {
                console.error('TODO API ERROR:', err);
                this.isLoading = false;
            }
        });
    }

    toggleStatus(todo: ToDo) {
        const updatedTodo = { ...todo, isCompleted: !todo.isCompleted };

        this.todoService.update(todo.id, updatedTodo).subscribe({
            next: () => {
                this.loadTodos();
                this.messageService.add({ severity: 'success', summary: 'Updated', detail: 'ToDo status changed', life: 3000 });
            },
            error: (err) => {
                console.error('STATUS UPDATE ERROR:', err);
            }
        });
    }
}
