import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ToDo } from '@/app/models/todo';
import { TodoSection } from './todo-section/todo-section';

@Component({
    selector: 'app-todo-board',
    imports: [TodoSection],
    templateUrl: './todo-board.html',
    styleUrl: './todo-board.scss'
})
export class TodoBoard {
    @Input() todos: ToDo[] = [];
    @Input() isLoading = false;

    @Output() statusChanged = new EventEmitter<ToDo>();

    get pendingTodos(): ToDo[] {
        return this.todos.filter((todo) => !todo.isCompleted);
    }

    get completedTodos(): ToDo[] {
        return this.todos.filter((todo) => todo.isCompleted);
    }
}
