import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { PacienteService } from '../../services/paciente';
import { Paciente } from '../../models/paciente';

@Component({
  selector: 'app-paciente-crud',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './paciente-crud.html',
  styleUrls: ['./paciente-crud.css'],
})
export class PacienteCrudComponent implements OnInit {
  private fb = inject(FormBuilder);
  private pacienteService = inject(PacienteService);

  successMessage = signal<string | null>(null);
  errorMessage = signal<string | null>(null);
  isEditing = signal(false);
  private currentPacienteId = signal<number | null>(null);

  pacientes = this.pacienteService.pacientes;
  pacienteForm!: FormGroup;

  ngOnInit(): void {
    this.pacienteForm = this.fb.group({
      nome: ['', Validators.required],
      cpf: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefone: ['', Validators.required],
    });
  }

  get f() {
    return this.pacienteForm.controls;
  }

  async onSubmit(): Promise<void> {
    if (this.pacienteForm.invalid) {
      this.showError('Formulário inválido. Verifique os campos.');
      this.pacienteForm.markAllAsTouched();
      return;
    }

    try {
      if (this.isEditing()) {
        const pacienteAtualizado: Paciente = {
          id: this.currentPacienteId()!,
          ...this.pacienteForm.value,
        };
        await this.pacienteService.updatePaciente(pacienteAtualizado);
        this.showSuccess('Paciente atualizado com sucesso!');
      } else {
        await this.pacienteService.addPaciente(this.pacienteForm.value);
        this.showSuccess('Paciente cadastrado com sucesso!');
      }
      this.resetForm();
    } catch (error) {
      this.showError('Ocorreu um erro ao salvar o paciente.');
      console.error(error);
    }
  }

  onEdit(paciente: Paciente): void {
    this.isEditing.set(true);
    this.currentPacienteId.set(paciente.id);
    this.pacienteForm.patchValue(paciente);
    window.scrollTo(0, 0);
  }

  async onDelete(id: number): Promise<void> {
    if (confirm('Tem certeza que deseja excluir este paciente?')) {
      try {
        await this.pacienteService.deletePaciente(id);
        this.showSuccess('Paciente excluído com sucesso!');
      } catch (error) {
        this.showError('Erro ao excluir paciente.');
      }
    }
  }

  onCancel(): void {
    this.resetForm();
  }

  private resetForm(): void {
    this.pacienteForm.reset();
    this.isEditing.set(false);
    this.currentPacienteId.set(null);
  }

  private showSuccess(message: string): void {
    this.successMessage.set(message);
    this.errorMessage.set(null);
    setTimeout(() => this.successMessage.set(null), 3000);
  }

  private showError(message: string): void {
    this.errorMessage.set(message);
    this.successMessage.set(null);
    setTimeout(() => this.errorMessage.set(null), 3000);
  }
}
