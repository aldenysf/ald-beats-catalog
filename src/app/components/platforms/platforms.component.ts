import { Component } from '@angular/core';
import { VinylLabelComponent } from '../vinyl-label/vinyl-label.component';
import { platforms } from '../../data/catalog-data';

@Component({
  selector: 'ald-platforms',
  standalone: true,
  imports: [VinylLabelComponent],
  templateUrl: './platforms.component.html',
  styleUrl: './platforms.component.scss'
})
export class PlatformsComponent {
  platforms = platforms;
}
