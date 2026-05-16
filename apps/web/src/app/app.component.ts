import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { API_ENDPOINTS, normalizeResumeSectionOrder } from '@resume-builder/shared';
import { resumeTemplateCatalog } from '@resume-builder/templates';
import { ApiClientService } from './api-client.service.js';
import { selectTemplateForPreview } from './builder-state.js';

@Component({
  selector: 'rb-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  private readonly api = inject(ApiClientService);

  readonly catalog = resumeTemplateCatalog;
  readonly mode = signal<'form' | 'inline'>('form');
  readonly selectedCategory = signal('all');
  readonly resume = this.api.resume;
  readonly orderedSections = computed(() => normalizeResumeSectionOrder(this.resume()));
  readonly visibleTemplates = computed(() => {
    const category = this.selectedCategory();
    return category === 'all' ? this.catalog : this.catalog.filter((template) => template.category === category);
  });
  readonly exportEndpoint = computed(() => this.api.endpoint(API_ENDPOINTS.pdf.export(this.resume().id)));


  selectTemplate(templateId: string): void {
    this.resume.set(selectTemplateForPreview(this.resume(), templateId));
  }

  setMode(mode: 'form' | 'inline'): void {
    this.mode.set(mode);
  }

  moveSection(sectionId: string, direction: -1 | 1): void {
    const current = this.resume();
    const sections = [...current.content.sections].sort((a, b) => a.order - b.order);
    const index = sections.findIndex((section) => section.id === sectionId);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= sections.length) {
      return;
    }
    [sections[index], sections[target]] = [sections[target], sections[index]];
    this.resume.set({
      ...current,
      content: { sections: sections.map((section, order) => ({ ...section, order: order + 1 })) },
      updatedAt: new Date().toISOString(),
    });
  }
}
