import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';
import { AnimalFact, AnimalFactService } from './animal-fact.service';
import { DogFactsResponse } from '../models/dog-facts-response';

@Injectable({
  providedIn: 'root',
})
export class DogService implements AnimalFactService {
  private apiUrl = 'https://dogapi.dog/api/v2/facts';

  constructor(private http: HttpClient) {}

  getFacts(limit: number): Observable<AnimalFact[]> {
    // Create an array of requests since the API returns one fact at a time
    const requests = Array(limit)
      .fill(null)
      .map(() =>
        this.http.get<DogFactsResponse>(this.apiUrl).pipe(
          map((response) => ({
            fact: response.data[0].attributes.body,
          }))
        )
      );

    // Use forkJoin to wait for all requests to complete
    return forkJoin(requests);
  }
}
