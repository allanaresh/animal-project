import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { AnimalFact, AnimalFactService } from './animal-fact.service';
import { CatFactsResponse } from '../models/cat-facts-response';

@Injectable({
  providedIn: 'root',
})
export class CatService implements AnimalFactService {
  private apiUrl = 'https://catfact.ninja/facts';

  constructor(private http: HttpClient) {}

  getFacts(limit: number): Observable<AnimalFact[]> {
    return this.http
      .get<CatFactsResponse>(`${this.apiUrl}?limit=${limit}`)
      .pipe(
        map((response) =>
          response.data.map((fact) => ({
            fact: fact.fact,
          }))
        )
      );
  }
}
