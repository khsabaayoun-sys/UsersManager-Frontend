import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToDo } from '@/app/models/todo';

@Component({
    selector: 'app-todo-card',
    imports: [ButtonModule, TagModule],
    templateUrl: './todo-card.html',
    styleUrl: './todo-card.scss'
})
export class TodoCard {
    @Input({ required: true }) todo!: ToDo;

    @Output() statusChanged = new EventEmitter<ToDo>();

    get actionLabel(): string {
        return this.todo.isCompleted ? 'Mark pending' : 'Complete';
    }

    get actionIcon(): string {
        return this.todo.isCompleted ? 'pi pi-undo' : 'pi pi-check';
    }

    get actionSeverity(): 'primary' | 'secondary' {
        return this.todo.isCompleted ? 'secondary' : 'primary';
    }

    getPrioritySeverity(priority?: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
        switch (priority) {
            case 'High':
                return 'danger';
            case 'Medium':
                return 'warn';
            case 'Low':
                return 'success';
            default:
                return 'info';
        }
    }
}
