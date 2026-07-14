import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ToDo } from '@/app/models/todo';

@Component({
    selector: 'app-todo-status-column',
    standalone: true,
    imports: [CommonModule, ButtonModule, TagModule],
    template: `
        <section class="todo-column">
            <header class="todo-column__header">
                <div>
                    <h3>{{ title }}</h3>
                    <span>{{ subtitle }}</span>
                </div>
                <strong>{{ todos.length }}</strong>
            </header>

            <div class="todo-column__list">
                @for (todo of todos; track todo.id) {
                    <article class="todo-card" [class.todo-card--completed]="todo.isCompleted">
                        <div class="todo-card__top">
                            <p-tag [value]="todo.priority || 'Normal'" [severity]="getPrioritySeverity(todo.priority)" />
                            <span>#{{ todo.id }}</span>
                        </div>

                        <h4>{{ todo.title }}</h4>

                        @if (todo.description) {
                            <p>{{ todo.description }}</p>
                        }

                        <div class="todo-card__meta">
                            <span>User {{ todo.userId }}</span>
                            @if (todo.categoryId) {
                                <span>Category {{ todo.categoryId }}</span>
                            }
                        </div>

                        <div class="todo-card__actions">
                            <p-button icon="pi pi-pencil" [rounded]="true" [text]="true" severity="secondary" (onClick)="edit.emit(todo)" />
                            <p-button icon="pi pi-trash" [rounded]="true" [text]="true" severity="danger" (onClick)="delete.emit(todo)" />
                            <p-button
                                [label]="todo.isCompleted ? 'Mark pending' : 'Complete'"
                                [icon]="todo.isCompleted ? 'pi pi-undo' : 'pi pi-check'"
                                size="small"
                                severity="secondary"
                                outlined
                                (onClick)="toggleStatus.emit(todo)"
                            />
                        </div>
                    </article>
                } @empty {
                    <div class="todo-column__empty">No {{ title.toLowerCase() }} tasks</div>
                }
            </div>
        </section>
    `,
    styles: [
        `
            .todo-column {
                min-width: 20rem;
                background: var(--surface-ground);
                border: 1px solid var(--surface-border);
                border-radius: 8px;
                overflow: hidden;
            }

            .todo-column__header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 1rem;
                padding: 1rem;
                border-bottom: 1px solid var(--surface-border);
                background: var(--surface-card);
            }

            .todo-column__header h3 {
                margin: 0;
                font-size: 1rem;
                font-weight: 700;
                color: var(--text-color);
            }

            .todo-column__header span {
                display: block;
                margin-top: 0.25rem;
                color: var(--text-color-secondary);
                font-size: 0.875rem;
            }

            .todo-column__header strong {
                min-width: 2rem;
                height: 2rem;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                border-radius: 999px;
                background: var(--surface-100);
                color: var(--text-color-secondary);
            }

            .todo-column__list {
                display: flex;
                flex-direction: column;
                gap: 0.875rem;
                min-height: 28rem;
                padding: 1rem;
            }

            .todo-card {
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
                padding: 1rem;
                border-radius: 8px;
                background: color-mix(in srgb, var(--primary-100) 55%, var(--surface-card));
                border: 1px solid color-mix(in srgb, var(--primary-color) 18%, transparent);
                box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
            }

            .todo-card--completed {
                background: color-mix(in srgb, var(--green-100) 60%, var(--surface-card));
                border-color: color-mix(in srgb, var(--green-500) 22%, transparent);
            }

            .todo-card__top,
            .todo-card__meta,
            .todo-card__actions {
                display: flex;
                align-items: center;
                gap: 0.5rem;
            }

            .todo-card__top,
            .todo-card__meta {
                justify-content: space-between;
                color: var(--text-color-secondary);
                font-size: 0.875rem;
            }

            .todo-card h4,
            .todo-card p {
                margin: 0;
            }

            .todo-card h4 {
                color: var(--text-color);
                font-size: 1rem;
                line-height: 1.35;
            }

            .todo-card p {
                color: var(--text-color-secondary);
                line-height: 1.45;
            }

            .todo-card__actions {
                justify-content: flex-end;
                flex-wrap: wrap;
            }

            .todo-column__empty {
                display: flex;
                min-height: 10rem;
                align-items: center;
                justify-content: center;
                border: 1px dashed var(--surface-border);
                border-radius: 8px;
                color: var(--text-color-secondary);
                text-align: center;
            }
        `
    ]
})
export class TodoStatusColumn {
    @Input({ required: true }) title = '';
    @Input() subtitle = '';
    @Input() todos: ToDo[] = [];

    @Output() edit = new EventEmitter<ToDo>();
    @Output() delete = new EventEmitter<ToDo>();
    @Output() toggleStatus = new EventEmitter<ToDo>();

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
