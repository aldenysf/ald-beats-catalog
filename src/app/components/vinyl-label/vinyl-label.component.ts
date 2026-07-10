import { Component, Input } from '@angular/core';

@Component({
  selector: 'ald-vinyl-label',
  standalone: true,
  template: `
    <div class="vinyl-label">
      <span>{{ text }}</span>
    </div>
  `
})
export class VinylLabelComponent {
  @Input({ required: true }) text!: string;
}
