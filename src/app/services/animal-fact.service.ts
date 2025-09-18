import { Observable } from 'rxjs';

export interface AnimalFact {
  fact: string;
}

export abstract class AnimalFactService {
  abstract getFacts(limit: number): Observable<AnimalFact[]>;
}