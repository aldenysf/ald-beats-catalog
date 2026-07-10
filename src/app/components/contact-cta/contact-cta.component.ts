import { Component } from '@angular/core';
import { VinylLabelComponent } from '../vinyl-label/vinyl-label.component';
import { artist } from '../../data/catalog-data';

@Component({
  selector: 'ald-contact-cta',
  standalone: true,
  imports: [VinylLabelComponent],
  templateUrl: './contact-cta.component.html',
  styleUrl: './contact-cta.component.scss'
})
export class ContactCtaComponent {
  artist = artist;
}
