import { TestBed } from '@angular/core/testing';
import { AnimalFactServiceFactory } from './animal-fact-service.factory';
import { CatService } from './cat.service';
import { DogService } from './dog.service';

describe('AnimalFactServiceFactory', () => {
  let factory: AnimalFactServiceFactory;
  let catService: jasmine.SpyObj<CatService>;
  let dogService: jasmine.SpyObj<DogService>;

  beforeEach(() => {
    catService = jasmine.createSpyObj('CatService', ['getFacts']);
    dogService = jasmine.createSpyObj('DogService', ['getFacts']);

    TestBed.configureTestingModule({
      providers: [
        AnimalFactServiceFactory,
        { provide: CatService, useValue: catService },
        { provide: DogService, useValue: dogService },
      ],
    });

    factory = TestBed.inject(AnimalFactServiceFactory);
  });

  it('should return cat service for cat type', () => {
    const service = factory.getService('cat');
    expect(service).toBe(catService);
  });

  it('should return dog service for dog type', () => {
    const service = factory.getService('dog');
    expect(service).toBe(dogService);
  });

  it('should throw error for unknown animal type', () => {
    expect(() => {
      //   @ts-ignore - testing invalid input
      factory.getService('unknown');
    }).toThrowError('Unknown animal type: unknown');
  });
});
