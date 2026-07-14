import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ToDo } from '../models/todo';

@Injectable({
    providedIn: 'root'
})
export class TodoService {

    private apiUrl = '/api/ToDo';

    constructor(private http: HttpClient) {}

    getByUserId(userId: number): Observable<ToDo[]> {
        return this.http.get<ToDo[]>(`${this.apiUrl}/user/${userId}`);
    }

    getById(id: number): Observable<ToDo> {
        return this.http.get<ToDo>(`${this.apiUrl}/${id}`);
    }

    create(todo: ToDo): Observable<any> {
        return this.http.post(this.apiUrl, todo);
    }

    update(id: number, todo: ToDo): Observable<any> {
        return this.http.put(`${this.apiUrl}/${id}`, todo);
    }

    delete(id: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}
