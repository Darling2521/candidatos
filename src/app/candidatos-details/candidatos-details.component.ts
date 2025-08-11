import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CandidatosService, Candidato } from '../candidatos.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-candidatos-details',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './candidatos-details.component.html',
  styleUrls: ['./candidatos-details.component.css']
})
export class CandidatosDetailsComponent implements OnInit {
  candidato?: Candidato;

  constructor(
    private route: ActivatedRoute,
    private candidatosService: CandidatosService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.candidatosService.getCandidato(id).subscribe(data => {
      this.candidato = data;
    });
  }
}
