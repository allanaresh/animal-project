import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnimalFactListComponent } from './animal-fact-list.component';
import { AnimalFactService } from '../../services/animal-fact.service';
import { MatListModule } from '@angular/material/list';
import { of, throwError } from 'rxjs';

describe('AnimalFactListComponent', () => {
  let component: AnimalFactListComponent;
  let fixture: ComponentFixture<AnimalFactListComponent>;
  let mockFactService: jasmine.SpyObj<AnimalFactService>;

  beforeEach(async () => {
    mockFactService = jasmine.createSpyObj('AnimalFactService', ['getFacts']);

    await TestBed.configureTestingModule({
      imports: [AnimalFactListComponent, MatListModule],
      providers: [
        { provide: AnimalFactService, useValue: mockFactService }
      ]
    }).compileComponents();
    
    fixture = TestBed.createComponent(AnimalFactListComponent);
    component = fixture.componentInstance;
    component.factService = mockFactService;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load facts on init', () => {
    const mockFacts = [{ fact: 'Test fact 1' }, { fact: 'Test fact 2' }];
    mockFactService.getFacts.and.returnValue(of(mockFacts));

    fixture.detectChanges();

    expect(component.facts).toEqual(mockFacts);
    expect(component.loading).toBeFalse();
    expect(component.error).toBeNull();
  });

  it('should handle errors when loading facts', () => {
    mockFactService.getFacts.and.returnValue(throwError(() => new Error('Test error')));

    fixture.detectChanges();

    expect(component.facts).toEqual([]);
    expect(component.loading).toBeFalse();
    expect(component.error).toBe('Failed to load animal facts');
  });

  it('should use default limit of 5', () => {
    mockFactService.getFacts.and.returnValue(of([]));

    fixture.detectChanges();

    expect(mockFactService.getFacts).toHaveBeenCalledWith(5);
  });

  it('should use provided limit', () => {
    component.limit = 10;
    mockFactService.getFacts.and.returnValue(of([]));

    fixture.detectChanges();

    expect(mockFactService.getFacts).toHaveBeenCalledWith(10);
  });
});