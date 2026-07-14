import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ToDo } from '@/app/models/todo';
import { TodoCard } from '../todo-card/todo-card';

@Component({
    selector: 'app-todo-section',
    imports: [TodoCard],
    templateUrl: './todo-section.html',
    styleUrl: './todo-section.scss'
})
export class TodoSection {
    @Input({ required: true }) title = '';
    @Input({ required: true }) subtitle = '';
    @Input() todos: ToDo[] = [];

    @Output() statusChanged = new EventEmitter<ToDo>();
}
