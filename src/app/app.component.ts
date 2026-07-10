import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { DiscographyComponent } from './components/discography/discography.component';
import { FeaturedVideoComponent } from './components/featured-video/featured-video.component';
import { PlatformsComponent } from './components/platforms/platforms.component';
import { BeatsCatalogComponent } from './components/beats-catalog/beats-catalog.component';
import { PricingComponent } from './components/pricing/pricing.component';
import { ContactCtaComponent } from './components/contact-cta/contact-cta.component';

@Component({
  selector: 'ald-root',
  standalone: true,
  imports: [
    HeroComponent,
    DiscographyComponent,
    FeaturedVideoComponent,
    PlatformsComponent,
    BeatsCatalogComponent,
    PricingComponent,
    ContactCtaComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly currentYear = new Date().getFullYear();
}
