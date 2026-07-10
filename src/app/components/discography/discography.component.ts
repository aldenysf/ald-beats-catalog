import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VinylLabelComponent } from '../vinyl-label/vinyl-label.component';
import { releases, Release } from '../../data/catalog-data';

interface ReleaseView extends Release {
  embedUrl: SafeResourceUrl;
}

@Component({
  selector: 'ald-discography',
  standalone: true,
  imports: [VinylLabelComponent],
  templateUrl: './discography.component.html',
  styleUrl: './discography.component.scss'
})
export class DiscographyComponent {
  releaseViews: ReleaseView[];

  constructor(private sanitizer: DomSanitizer) {
    this.releaseViews = releases.map((r) => ({
      ...r,
      embedUrl: this.sanitizer.bypassSecurityTrustResourceUrl(
        `https://open.spotify.com/embed/album/${r.spotifyAlbumId}?utm_source=generator&theme=0`
      )
    }));
  }
}
