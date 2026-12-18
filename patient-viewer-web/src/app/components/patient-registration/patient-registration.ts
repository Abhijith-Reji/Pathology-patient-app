import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { inject, signal } from '@angular/core';
@Component({
  imports: [
    CommonModule,
    FormsModule,
  ],
  selector: 'app-patient-registration',
  styleUrl: './patient-registration.css',
  templateUrl: './patient-registration.html',
})
export class PatientRegistration {
  patient = { FirstName: '', LastName: '', DateOfBirth: '' };
  private readonly http = inject(HttpClient);
  readonly saveMessage = signal('');
  private readonly patientsUrl = 'https://localhost:44343/api/patients';
  readonly savedPatient = signal<{
    id: number;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
  } | null>(null);
  readonly detailsMessage = signal('');

  readonly patients = signal<{ id: number; name: string; dob: string }[]>([]);
  readonly listMessage = signal('');

  save(): void {
    this.savedPatient.set(null);
    this.detailsMessage.set('');
    this.saveMessage.set('Saving patient...');
    this.http.post<{ PatientId?: number; patientId?: number }>
      (this.patientsUrl, this.patient).subscribe({
        next: (saved) => {
          const id = saved.patientId ?? saved?.PatientId;
          this.saveMessage.set(id == null ? "Patient saved." : "Patient Saved with ID : " + id);
          if (id != null) {
            this.loadPatient(id);
            this.loadPatients();
          } else {
            this.detailsMessage.set('Patient saved, but the API did not return an ID.');
          }
        },
        error: (err) => {
          console.error('Error saving patient:', err);
          this.saveMessage.set('Error saving patient. Please try again.');
        }
      })
  }

  private loadPatient(id: number): void {
    this.detailsMessage.set('Loading saved details…');

    this.http.get<{
      FirstName?: string; firstName?: string;
      LastName?: string; lastName?: string;
      DateOfBirth?: string; dateOfBirth?: string;
    }>(`${this.patientsUrl}/${id}`).subscribe({
      next: (data) => {
        this.savedPatient.set({
          id,
          firstName: data.FirstName ?? data.firstName ?? '',
          lastName: data.LastName ?? data.lastName ?? '',
          dateOfBirth: (data.DateOfBirth ?? data.dateOfBirth ?? '').slice(0, 10)
        });
        this.detailsMessage.set('');
      },
      error: (err) => {
        this.detailsMessage.set('Patient saved, but the details could not be loaded.');
        console.error('Patient GET failed:', err);
      }
    });
  }


  loadPatients(): void {
    this.listMessage.set('Loading patients…');
    this.http.get<Array<{
      PatientId?: number; patientId?: number;
      FirstName?: string; firstName?: string;
      LastName?: string; lastName?: string;
      DateOfBirth?: string; dateOfBirth?: string;
    }>>(this.patientsUrl).subscribe({
      next: (rows) => {
        this.patients.set(rows.map(p => ({
          id: (p.PatientId ?? p.patientId)!,
          name: `${p.FirstName ?? p.firstName ?? ''} ${p.LastName ?? p.lastName ?? ''}`.trim(),
          dob: (p.DateOfBirth ?? p.dateOfBirth ?? '').slice(0, 10)
        })));
        this.listMessage.set(rows.length ? '' : 'No patients yet.');
      },
      error: () => this.listMessage.set('Could not load patients.')
    });
  }
}
