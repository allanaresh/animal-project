import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { DogService } from './dog.service';
import { DogFactsResponse } from '../models/dog-facts-response';

describe('DogService', () => {
  let service: DogService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [DogService],
    });
    service = TestBed.inject(DogService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should make multiple requests for required number of facts', (done) => {
    const mockResponse: DogFactsResponse = {
      data: [
        {
          id: '1',
          type: 'fact',
          attributes: {
            body: 'Test dog fact',
          },
        },
      ],
    };

    // Subscribe and assert in the subscription
    service.getFacts(2).subscribe({
      next: (facts) => {
        expect(facts).toEqual([
          { fact: 'Test dog fact' },
          { fact: 'Test dog fact' },
        ]);
        done(); // Mark the test as complete
      },
      error: (error) => {
        done.fail(error); // Fail the test if there's an error
      },
    });

    // Get all pending requests
    const requests = httpMock.match('https://dogapi.dog/api/v2/facts');
    expect(requests.length).toBe(2); // Verify we have exactly 2 requests

    // Verify and respond to each request
    requests.forEach((req) => {
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });
});
