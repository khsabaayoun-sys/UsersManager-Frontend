import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError, map } from 'rxjs';
import { User } from '../models/user';

@Injectable({ providedIn: 'root' })
export class UserService {
    private readonly apiUrl = '/api/Users';
    private readonly fallbackUsers: User[] = [
        { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', age: 35 },
        { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@example.com', age: 28 },
        { id: 3, firstName: 'Alex', lastName: 'Johnson', email: 'alex.johnson@example.com', age: 41 }
    ];

    constructor(private http: HttpClient) {}

    getUsers(): Observable<User[]> {
        return this.http.get<any[]>(this.apiUrl).pipe(
            map((data) => data.map((item) => this.normalizeUser(item))),
            catchError(() => {
                console.warn('Users API is unavailable. Showing demo users instead.');
                return of(this.fallbackUsers);
            })
        );
    }

    addUser(user: User): Observable<User> {
        return this.http.post<any>(this.apiUrl, user).pipe(
            map((item) => this.normalizeUser(item || user)),
            catchError(() => of({ ...user, id: Date.now() }))
        );
    }

    deleteUser(id: number): Observable<boolean> {
        return this.http.delete(`${this.apiUrl}/${id}`).pipe(
            map(() => true),
            catchError(() => of(false))
        );
    }

    private normalizeUser(item: any): User {
        const fullName = this.getValue(item, ['fullName', 'name', 'full_name']);
        const firstName = this.getValue(item, ['firstName', 'first_name', 'FirstName']) || (typeof fullName === 'string' ? fullName.split(' ')[0] ?? '' : '');
        const lastName = this.getValue(item, ['lastName', 'last_name', 'LastName']) || (typeof fullName === 'string' ? fullName.split(' ').slice(1).join(' ') ?? '' : '');

        return {
            id: Number(item?.id ?? 0),
            firstName: String(firstName ?? ''),
            lastName: String(lastName ?? ''),
            email: String(this.getValue(item, ['email', 'Email', 'emailAddress']) ?? ''),
            age: Number(this.getValue(item, ['age', 'Age']) ?? 0)
        };
    }

    private getValue(item: any, keys: string[]): any {
        for (const key of keys) {
            if (item?.[key] !== undefined && item?.[key] !== null) {
                return item[key];
            }
        }

        return undefined;
    }
}