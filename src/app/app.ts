import { Component } from '@angular/core';
import { PacienteCrudComponent } from './components/paciente-crud/paciente-crud';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PacienteCrudComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  title = 'clinica-app';
}
