import { Component } from '@angular/core';
import { VinylLabelComponent } from '../vinyl-label/vinyl-label.component';
import { beatstore } from '../../data/catalog-data';

@Component({
  selector: 'ald-beats-catalog',
  standalone: true,
  imports: [VinylLabelComponent],
  templateUrl: './beats-catalog.component.html',
  styleUrl: './beats-catalog.component.scss'
})
export class BeatsCatalogComponent {
  beatstore = beatstore;
}
