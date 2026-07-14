import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface LoginRequest {
    email: string;
    password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
    private readonly storageKey = 'isAuthenticated';
    private readonly apiUrl = '/api/Auth';

    constructor(private http: HttpClient) {}

    isAuthenticated(): boolean {
        return localStorage.getItem(this.storageKey) === 'true' || sessionStorage.getItem(this.storageKey) === 'true';
    }

    login(credentials: LoginRequest, rememberMe: boolean): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/login`, credentials).pipe(tap(() => this.setAuthenticated(rememberMe)));
    }

    setAuthenticated(rememberMe: boolean): void {
        const storage = rememberMe ? localStorage : sessionStorage;
        const otherStorage = rememberMe ? sessionStorage : localStorage;

        storage.setItem(this.storageKey, 'true');
        otherStorage.removeItem(this.storageKey);
    }

    logout(): void {
        localStorage.removeItem(this.storageKey);
        sessionStorage.removeItem(this.storageKey);
    }
}
