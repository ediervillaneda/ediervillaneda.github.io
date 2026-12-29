import { Component, computed, inject, signal } from '@angular/core';

import { ContentService } from '../../content/content.service';

/** Jobs listed before the "show more" button is used. */
const VISIBLE_JOBS = 2;

@Component({
  selector: 'app-resume',
  templateUrl: './resume.component.html',
})
export class ResumeComponent {
  protected readonly content = inject(ContentService);
  protected readonly expanded = signal(false);

  private readonly experience = computed(() => this.content.content()?.resume.experience ?? []);

  protected readonly jobs = computed(() =>
    this.expanded() ? this.experience() : this.experience().slice(0, VISIBLE_JOBS),
  );
  protected readonly canExpand = computed(() => this.experience().length > VISIBLE_JOBS);

  protected toggle(): void {
    this.expanded.update((expanded) => !expanded);
  }
}
