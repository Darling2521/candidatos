import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Candidato {
  id?: string;
  nombre: string;
  edad: number;
  experiencia_laboral_anios: number;
  nivel_estudios: string;
}

@Injectable({
  providedIn: 'root'
})
export class CandidatosService {
  private apiUrl = 'http://localhost:5000/candidatos'; // URL de tu API Flask

  constructor(private http: HttpClient) {}

  getCandidatos(): Observable<Candidato[]> {
    return this.http.get<Candidato[]>(this.apiUrl);
  }

  getCandidato(id: string): Observable<Candidato> {
    return this.http.get<Candidato>(`${this.apiUrl}/${id}`);
  }

  addCandidato(candidato: Candidato): Observable<Candidato> {
    return this.http.post<Candidato>(this.apiUrl, candidato);
  }

  updateCandidato(id: string, candidato: Candidato): Observable<Candidato> {
    return this.http.put<Candidato>(`${this.apiUrl}/${id}`, candidato);
  }

  deleteCandidato(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
