import { Component, inject } from '@angular/core';

import { ContentService } from '../../content/content.service';

@Component({
  selector: 'app-references',
  templateUrl: './references.component.html',
})
export class ReferencesComponent {
  protected readonly content = inject(ContentService);
}
