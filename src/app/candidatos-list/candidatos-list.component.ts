import { Component, OnInit } from '@angular/core';
import { CandidatosService, Candidato } from '../candidatos.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-candidatos-list',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './candidatos-list.component.html',
  styleUrls: ['./candidatos-list.component.css']
})
export class CandidatosListComponent implements OnInit {
  candidatos: Candidato[] = [];

  constructor(private candidatosService: CandidatosService) {}

  ngOnInit(): void {
    this.loadCandidatos();
  }

  loadCandidatos() {
    this.candidatosService.getCandidatos().subscribe(data => {
      this.candidatos = data;
    });
  }

  deleteCandidato(id: string) {
    if (confirm('¿Seguro que deseas eliminar este candidato?')) {
      this.candidatosService.deleteCandidato(id).subscribe(() => {
        this.loadCandidatos();
      });
    }
  }
}
