import { Component, ElementRef, ViewChild, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Editor } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit';
import { API_ENDPOINTS, normalizeResumeSectionOrder } from '@resume-builder/shared';
import { resumeTemplateCatalog } from '@resume-builder/templates';
import { ApiClientService } from './api-client.service.js';
import { applyInlineSectionText, getResumeSectionInlineText, selectTemplateForPreview } from './builder-state.js';

@Component({
  selector: 'rb-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  @ViewChild('inlineEditorHost') private inlineEditorHost?: ElementRef<HTMLElement>;

  private readonly api = inject(ApiClientService);
  private editor?: Editor;

  readonly catalog = resumeTemplateCatalog;
  readonly mode = signal<'form' | 'inline'>('form');
  readonly selectedCategory = signal('all');
  readonly resume = this.api.resume;
  readonly activeSectionId = signal('summary');
  readonly inlineEditorText = signal('');
  readonly orderedSections = computed(() => normalizeResumeSectionOrder(this.resume()));
  readonly visibleTemplates = computed(() => {
    const category = this.selectedCategory();
    return category === 'all' ? this.catalog : this.catalog.filter((template) => template.category === category);
  });
  readonly activeSection = computed(() => this.orderedSections().find((section) => section.id === this.activeSectionId()) ?? this.orderedSections()[0]);
  readonly exportEndpoint = computed(() => this.api.endpoint(API_ENDPOINTS.pdf.export(this.resume().id)));

  ngAfterViewInit(): void {
    this.editor = new Editor({
      element: this.inlineEditorHost?.nativeElement,
      extensions: [StarterKit],
      content: this.wrapEditorText(this.activeSectionText()),
      onUpdate: ({ editor }) => this.inlineEditorText.set(editor.getText()),
    });
    this.inlineEditorText.set(this.editor.getText());
  }

  ngOnDestroy(): void {
    this.editor?.destroy();
  }

  selectTemplate(templateId: string): void {
    this.persistActiveEditorText();
    this.resume.set(selectTemplateForPreview(this.resume(), templateId));
    this.syncEditorToActiveSection();
  }

  setMode(mode: 'form' | 'inline'): void {
    this.mode.set(mode);
    if (mode === 'inline') {
      this.syncEditorToActiveSection();
    }
  }

  setActiveSection(sectionId: string): void {
    this.persistActiveEditorText();
    this.activeSectionId.set(sectionId);
    this.syncEditorToActiveSection();
  }

  saveInlineSection(): void {
    this.persistActiveEditorText();
    this.syncEditorToActiveSection();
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

  private syncEditorToActiveSection(): void {
    const text = this.activeSectionText();
    this.inlineEditorText.set(text);
    this.editor?.commands.setContent(this.wrapEditorText(text), { emitUpdate: false });
  }

  private persistActiveEditorText(): void {
    const section = this.activeSection();
    if (!section || this.mode() !== 'inline') {
      return;
    }
    const editedText = this.editor?.getText() ?? this.inlineEditorText();
    this.resume.set(applyInlineSectionText(this.resume(), section.id, editedText));
  }

  private activeSectionText(): string {
    const section = this.activeSection();
    return section ? getResumeSectionInlineText(section) : '';
  }

  private wrapEditorText(text: string): string {
    const escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br>');
    return `<p>${escaped}</p>`;
  }
}
