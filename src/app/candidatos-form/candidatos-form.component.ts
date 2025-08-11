import { Component } from '@angular/core';
import { CandidatosService, Candidato } from '../candidatos.service';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-candidatos-form',
  standalone: true,
    imports: [
    CommonModule,
    FormsModule,     
    RouterModule
  ],
  templateUrl: './candidatos-form.component.html',
  styleUrls: ['./candidatos-form.component.css']
})
export class CandidatosFormComponent {
  candidato: Candidato = {
    nombre: '',
    edad: 0,
    experiencia_laboral_anios: 0,
    nivel_estudios: ''
  };

  constructor(
    private candidatosService: CandidatosService,
    private router: Router
  ) {}

  guardarCandidato() {
    this.candidatosService.addCandidato(this.candidato).subscribe(() => {
      this.router.navigate(['/']);
    });
  }
}
