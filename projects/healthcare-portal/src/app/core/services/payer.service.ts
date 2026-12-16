import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { resolveHealthcareApiUrl } from './api-url';

export interface Payer {
  id: string;
  code: string;
  name: string;
  contactNumber: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class PayerService {
  private readonly apiUrl = resolveHealthcareApiUrl('http://localhost:5000/api/payers');

  constructor(private http: HttpClient) {}

  getAllPayers(): Observable<Payer[]> {
    return this.http.get<Payer[]>(this.apiUrl);
  }

  getPayerById(id: string): Observable<Payer> {
    return this.http.get<Payer>(`${this.apiUrl}/${id}`);
  }
}
