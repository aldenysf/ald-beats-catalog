import { Component } from '@angular/core';
import { VinylLabelComponent } from '../vinyl-label/vinyl-label.component';
import { pricingGroups, licenseTerms } from '../../data/catalog-data';

@Component({
  selector: 'ald-pricing',
  standalone: true,
  imports: [VinylLabelComponent],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss'
})
export class PricingComponent {
  pricingGroups = pricingGroups;
  licenseTerms = licenseTerms;
}
