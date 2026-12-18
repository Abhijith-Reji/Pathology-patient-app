import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PatientRegistration } from './components/patient-registration/patient-registration';

@Component({
  imports: [PatientRegistration],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('patient-viewer-web');
}
