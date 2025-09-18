import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MatButtonToggleChange,
  MatButtonToggleModule,
} from '@angular/material/button-toggle';
import { MatListModule } from '@angular/material/list';
import { AnimalFactListComponent } from './components/animal-fact-list/animal-fact-list.component';
import { AnimalFactService } from './services/animal-fact.service';
import {
  AnimalFactServiceFactory,
  AnimalType,
} from './services/animal-fact-service.factory';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonToggleModule,
    MatListModule,
    AnimalFactListComponent,
    HttpClientModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'animal-project';
  selectedAnimalType: AnimalType = 'cat';
  currentService: AnimalFactService;

  constructor(private serviceFactory: AnimalFactServiceFactory) {
    this.currentService = this.serviceFactory.getService(
      this.selectedAnimalType
    );
  }

  onFactsSourceChange(event: MatButtonToggleChange) {
    console.log('Animal type changed to:', event.value);
    const animalType = event.value === 'cats' ? 'cat' : 'dog';
    this.selectedAnimalType = animalType;
    this.currentService = this.serviceFactory.getService(animalType);
  }
}
