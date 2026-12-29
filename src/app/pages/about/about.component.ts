import { Component, inject } from '@angular/core';

import { ContentService } from '../../content/content.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
})
export class AboutComponent {
  protected readonly content = inject(ContentService);
}
