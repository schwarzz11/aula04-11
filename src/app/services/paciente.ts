import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import { Paciente } from '../models/paciente';

@Injectable({
  providedIn: 'root',
})
export class PacienteService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/pacientes';

  private pacientesState = signal<Paciente[]>([]);
  public pacientes = this.pacientesState.asReadonly();

  constructor() {
    this.loadPacientes();
  }

  async loadPacientes() {
    try {
      const pacientesDaApi = await lastValueFrom(this.http.get<Paciente[]>(this.apiUrl));
      this.pacientesState.set(pacientesDaApi);
    } catch (error) {
      console.error('Erro ao carregar pacientes:', error);
    }
  }

  async addPaciente(paciente: Omit<Paciente, 'id'>) {
    const novoPaciente = await lastValueFrom(this.http.post<Paciente>(this.apiUrl, paciente));
    this.pacientesState.update((pacientesAtuais) => [...pacientesAtuais, novoPaciente]);
  }

  async updatePaciente(pacienteAtualizado: Paciente) {
    const url = `${this.apiUrl}/${pacienteAtualizado.id}`;
    await lastValueFrom(this.http.put<Paciente>(url, pacienteAtualizado));
    this.pacientesState.update((pacientesAtuais) =>
      pacientesAtuais.map((p) => (p.id === pacienteAtualizado.id ? pacienteAtualizado : p))
    );
  }

  async deletePaciente(id: number) {
    const url = `${this.apiUrl}/${id}`;
    await lastValueFrom(this.http.delete(url));
    this.pacientesState.update((pacientesAtuais) => pacientesAtuais.filter((p) => p.id !== id));
  }
}
