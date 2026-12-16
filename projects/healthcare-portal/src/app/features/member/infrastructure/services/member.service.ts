import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Member } from '../../domain/models/member.model';
import { resolveHealthcareApiUrl } from '../../../../core/services/api-url';

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  private http = inject(HttpClient);
  private readonly apiUrl = resolveHealthcareApiUrl('http://localhost:5000/api/patients/patients');

  getById(id: string): Observable<Member> {
    return this.http.get<Member>(`${this.apiUrl}/${id}`);
  }

  upsert(member: Member): Observable<Member> {
    return this.http.post<Member>(this.apiUrl, member);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
