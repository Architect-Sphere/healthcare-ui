import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { resolveHealthcareApiUrl } from './api-url';

export interface PrescriptionMedication {
  id?: string;
  prescriptionId?: string;
  drugName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

export interface Prescription {
  id?: string;
  appointmentId: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  datePrescribed?: string;
  notes: string;
  medications: PrescriptionMedication[];
}

@Injectable({
  providedIn: 'root'
})
export class PrescriptionService {
  private readonly apiUrl = resolveHealthcareApiUrl('http://localhost:5000/api/prescriptions');

  constructor(private http: HttpClient) {}

  createPrescription(prescription: Prescription): Observable<Prescription> {
    return this.http.post<Prescription>(this.apiUrl, prescription);
  }

  getPatientPrescriptions(patientId: string): Observable<Prescription[]> {
    return this.http.get<Prescription[]>(`${this.apiUrl}/patient/${patientId}`);
  }

  getDoctorPrescriptions(doctorId: string): Observable<Prescription[]> {
    return this.http.get<Prescription[]>(`${this.apiUrl}/doctor/${doctorId}`);
  }

  getPrescriptionDetails(id: string): Observable<Prescription> {
    return this.http.get<Prescription>(`${this.apiUrl}/${id}`);
  }
}
