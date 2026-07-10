import { Component } from '@angular/core';
import { artist } from '../../data/catalog-data';

@Component({
  selector: 'ald-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  artist = artist;

  // Relative bar heights for the ambient waveform — irregular on
  // purpose, a real waveform never repeats in a clean pattern.
  bars = [22, 40, 18, 55, 30, 70, 26, 48, 60, 34, 20, 44, 38, 66, 28, 50, 24, 58, 32, 42];
}
