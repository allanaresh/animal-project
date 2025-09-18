import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { CatService } from './cat.service';
import { CatFactsResponse } from '../models/cat-facts-response';

describe('CatService', () => {
  let service: CatService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CatService],
    });
    service = TestBed.inject(CatService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should transform cat facts response', () => {
    const mockResponse: CatFactsResponse = {
      data: [
        { fact: 'Test fact 1', length: 10 },
        { fact: 'Test fact 2', length: 10 },
      ],
    };

    service.getFacts(2).subscribe((facts) => {
      expect(facts).toEqual([{ fact: 'Test fact 1' }, { fact: 'Test fact 2' }]);
    });

    const req = httpMock.expectOne('https://catfact.ninja/facts?limit=2');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });
});
