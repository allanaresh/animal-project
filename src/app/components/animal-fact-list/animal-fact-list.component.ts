import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import {
  AnimalFact,
  AnimalFactService,
} from '../../services/animal-fact.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-animal-fact-list',
  standalone: true,
  imports: [NgIf, NgFor],
  templateUrl: './animal-fact-list.component.html',
  styleUrl: './animal-fact-list.component.scss',
})
export class AnimalFactListComponent implements OnInit, OnChanges {
  @Input() factService!: AnimalFactService;
  @Input() limit: number = 5;

  facts: AnimalFact[] = [];
  loading: boolean = false;
  error: string | null = null;

  ngOnInit() {
    this.loadFacts();
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['factService'] && !changes['factService'].firstChange) {
      this.loadFacts();
    }
  }

  loadFacts() {
    this.loading = true;
    this.error = null;

    this.factService.getFacts(this.limit).subscribe({
      next: (facts) => {
        console.log('Fetched facts:', facts);
        this.facts = facts;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load animal facts';
        this.loading = false;
        console.error('Error loading facts:', err);
      },
    });
  }
}
