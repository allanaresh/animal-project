import { Injectable } from '@angular/core';
import { CatService } from './cat.service';
import { DogService } from './dog.service';
import { AnimalFactService } from './animal-fact.service';

export type AnimalType = 'cat' | 'dog';

@Injectable({
  providedIn: 'root',
})
export class AnimalFactServiceFactory {
  constructor(private catService: CatService, private dogService: DogService) {}

  getService(type: AnimalType): AnimalFactService {
    console.log('Getting service for animal type:', type);
    switch (type) {
      case 'cat':
        return this.catService;
      case 'dog':
        return this.dogService;
      default:
        throw new Error(`Unknown animal type: ${type}`);
    }
  }
}
