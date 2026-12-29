import { Component, computed, inject } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';

import { ContentService } from '../../content/content.service';
import { buildTimeline } from './timeline';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  imports: [FaIconComponent],
})
export class HeroComponent {
  protected readonly content = inject(ContentService);

  protected readonly timeline = computed(() => {
    const jobs = this.content.content()?.resume.experience;
    return jobs && buildTimeline(jobs, new Date().getFullYear());
  });
}
