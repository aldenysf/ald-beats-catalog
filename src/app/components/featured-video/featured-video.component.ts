import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VinylLabelComponent } from '../vinyl-label/vinyl-label.component';
import { featuredVideo } from '../../data/catalog-data';

@Component({
  selector: 'ald-featured-video',
  standalone: true,
  imports: [VinylLabelComponent],
  templateUrl: './featured-video.component.html',
  styleUrl: './featured-video.component.scss'
})
export class FeaturedVideoComponent {
  video = featuredVideo;
  embedUrl: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {
    this.embedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${featuredVideo.youtubeId}`
    );
  }
}
