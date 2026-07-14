import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { RippleModule } from 'primeng/ripple';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { User } from '@/app/models/user';
import { ToDo } from '@/app/models/todo';
import { TodoService } from '@/app/services/todo.service';
import { UserService } from '@/app/services/user.service';
import { TodoStatusColumn } from './todo-status-column';

@Component({
    selector: 'app-crud',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ButtonModule,
        ConfirmDialogModule,
        DialogModule,
        InputNumberModule,
        InputTextModule,
        RippleModule,
        SelectModule,
        TextareaModule,
        ToastModule,
        ToolbarModule,
        TodoStatusColumn
    ],
    template: `
        <p-toast />

        <div class="todo-board-page">
            <p-toolbar styleClass="mb-6">
                <ng-template #start>
                    <div class="todo-toolbar">
                        <p-button label="New ToDo" icon="pi pi-plus" severity="secondary" (onClick)="openNew()" />
                        <p-select
                            [(ngModel)]="selectedUserId"
                            [options]="users"
                            optionLabel="firstName"
                            optionValue="id"
                            placeholder="Load tasks by user"
                            class="todo-user-select"
                            (onChange)="loadTodos()"
                        />
                    </div>
                </ng-template>
            </p-toolbar>

            <div class="todo-board-heading">
                <div>
                    <h2>ToDo Board</h2>
                    <p>Tasks are grouped by the status selected when you create or edit a ToDo.</p>
                </div>
                <span>{{ todos().length }} total</span>
            </div>

            <div class="todo-board">
                <app-todo-status-column
                    title="Pending"
                    subtitle="Tasks still waiting"
                    [todos]="pendingTodos()"
                    (edit)="editTodo($event)"
                    (delete)="deleteTodo($event)"
                    (toggleStatus)="toggleTodoStatus($event)"
                />

                <app-todo-status-column
                    title="Completed"
                    subtitle="Finished tasks"
                    [todos]="completedTodos()"
                    (edit)="editTodo($event)"
                    (delete)="deleteTodo($event)"
                    (toggleStatus)="toggleTodoStatus($event)"
                />
            </div>
        </div>

        <p-dialog [(visible)]="todoDialog" [style]="{ width: '450px' }" header="ToDo Details" [modal]="true">
            <ng-template #content>
                <div class="flex flex-col gap-6">
                    <div>
                        <label class="block font-bold mb-3">User</label>
                        <p-select [(ngModel)]="todo.userId" [options]="users" optionLabel="firstName" optionValue="id" placeholder="Select User" appendTo="body" fluid />
                    </div>

                    <div>
                        <label class="block font-bold mb-3">Category ID</label>
                        <p-inputnumber [(ngModel)]="todo.categoryId" fluid />
                    </div>

                    <div>
                        <label class="block font-bold mb-3">Title</label>
                        <input type="text" pInputText [(ngModel)]="todo.title" required autofocus fluid />
                        <small class="text-red-500" *ngIf="submitted && !todo.title">Title is required.</small>
                    </div>

                    <div>
                        <label class="block font-bold mb-3">Description</label>
                        <textarea pTextarea [(ngModel)]="todo.description" rows="3" cols="20" fluid></textarea>
                    </div>

                    <div>
                        <label class="block font-bold mb-3">Priority</label>
                        <p-select [(ngModel)]="todo.priority" [options]="priorities" optionLabel="label" optionValue="value" placeholder="Select Priority" appendTo="body" fluid />
                    </div>

                    <div>
                        <label class="block font-bold mb-3">Status</label>
                        <p-select [(ngModel)]="todo.isCompleted" [options]="statuses" optionLabel="label" optionValue="value" placeholder="Select Status" appendTo="body" fluid />
                    </div>
                </div>
            </ng-template>

            <ng-template #footer>
                <p-button label="Cancel" icon="pi pi-times" text (click)="hideDialog()" />
                <p-button label="Save" icon="pi pi-check" (click)="saveTodo()" />
            </ng-template>
        </p-dialog>

        <p-confirmdialog [style]="{ width: '450px' }" />
    `,
    styles: [
        `
            .todo-board-page {
                display: flex;
                flex-direction: column;
                gap: 1rem;
            }

            .todo-toolbar {
                display: flex;
                align-items: center;
                gap: 0.75rem;
                flex-wrap: wrap;
            }

            .todo-user-select {
                min-width: 14rem;
            }

            .todo-board-heading {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 1rem;
            }

            .todo-board-heading h2 {
                margin: 0;
                font-size: 1.5rem;
                color: var(--text-color);
            }

            .todo-board-heading p {
                margin: 0.35rem 0 0;
                color: var(--text-color-secondary);
            }

            .todo-board-heading span {
                min-width: 5rem;
                text-align: center;
                padding: 0.5rem 0.75rem;
                border-radius: 999px;
                background: var(--surface-card);
                border: 1px solid var(--surface-border);
                color: var(--text-color-secondary);
                font-weight: 700;
            }

            .todo-board {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 1rem;
                align-items: start;
            }

            @media (max-width: 900px) {
                .todo-board {
                    grid-template-columns: 1fr;
                }
            }
        `
    ],
    providers: [MessageService, ConfirmationService, UserService]
})
export class Crud implements OnInit {
    todoDialog = false;
    submitted = false;

    todos = signal<ToDo[]>([]);
    pendingTodos = computed(() => this.todos().filter((todo) => !todo.isCompleted));
    completedTodos = computed(() => this.todos().filter((todo) => todo.isCompleted));

    todo!: ToDo;
    users: User[] = [];
    selectedUserId: number | null = null;

    priorities = [
        { label: 'Low', value: 'Low' },
        { label: 'Medium', value: 'Medium' },
        { label: 'High', value: 'High' }
    ];

    statuses = [
        { label: 'Pending', value: false },
        { label: 'Completed', value: true }
    ];

    constructor(
        private todoService: TodoService,
        private userService: UserService,
        private messageService: MessageService,
        private confirmationService: ConfirmationService
    ) {}

    ngOnInit() {
        this.loadUsers();
    }

    loadUsers() {
        this.userService.getUsers().subscribe({
            next: (data) => {
                this.users = data;
            },
            error: (err) => {
                console.error('USERS API ERROR:', err);
            }
        });
    }

    loadTodos(userId?: number) {
        const id = userId ?? this.selectedUserId;

        if (!id) {
            this.todos.set([]);
            return;
        }

        this.todoService.getByUserId(id).subscribe({
            next: (data) => {
                this.todos.set(data);
            },
            error: (err) => {
                console.error('TODO API ERROR:', err);
            }
        });
    }

    openNew() {
        this.todo = {
            id: 0,
            userId: this.selectedUserId ?? 0,
            categoryId: null,
            title: '',
            description: '',
            isCompleted: false
        };

        this.submitted = false;
        this.todoDialog = true;
    }

    editTodo(todo: ToDo) {
        this.todo = { ...todo };
        this.todoDialog = true;
    }

    hideDialog() {
        this.todoDialog = false;
        this.submitted = false;
    }

    saveTodo() {
        this.submitted = true;

        if (!this.todo.title?.trim()) {
            return;
        }

        if (!this.todo.userId || this.todo.userId === 0) {
            alert('Please select a user');
            return;
        }

        if (this.todo.id && this.todo.id !== 0) {
            this.todoService.update(this.todo.id, this.todo).subscribe({
                next: () => {
                    this.selectedUserId = this.todo.userId;
                    this.loadTodos(this.todo.userId);
                    this.todoDialog = false;
                    this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'ToDo Updated', life: 3000 });
                }
            });
            return;
        }

        const selectedUserId = this.todo.userId;

        this.todoService.create(this.todo).subscribe({
            next: () => {
                this.selectedUserId = selectedUserId;
                this.loadTodos(selectedUserId);
                this.todoDialog = false;
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'ToDo Created', life: 3000 });
            },
            error: (err) => {
                console.error('CREATE TODO ERROR:', err);
            }
        });
    }

    toggleTodoStatus(todo: ToDo) {
        const updatedTodo = { ...todo, isCompleted: !todo.isCompleted };

        this.todoService.update(todo.id, updatedTodo).subscribe({
            next: () => {
                this.loadTodos(todo.userId);
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Status Updated', life: 3000 });
            },
            error: (err) => {
                console.error('UPDATE TODO STATUS ERROR:', err);
            }
        });
    }

    deleteTodo(todo: ToDo) {
        this.confirmationService.confirm({
            message: 'Are you sure you want to delete ' + todo.title + '?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.todoService.delete(todo.id).subscribe({
                    next: () => {
                        this.loadTodos(todo.userId);
                        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'ToDo Deleted', life: 3000 });
                    }
                });
            }
        });
    }
}
