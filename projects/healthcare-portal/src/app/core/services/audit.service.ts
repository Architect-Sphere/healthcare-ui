import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { resolveHealthcareApiUrl } from './api-url';

export interface AuditLog {
  id: string;
  userId: string;
  userEmail: string;
  action: string;
  ipAddress: string;
  timestamp: string;
  details: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuditService {
  private readonly apiUrl = resolveHealthcareApiUrl('http://localhost:5000/api/audit');

  constructor(private http: HttpClient) {}

  getLogs(): Observable<AuditLog[]> {
    return this.http.get<AuditLog[]>(`${this.apiUrl}/logs`);
  }
}
