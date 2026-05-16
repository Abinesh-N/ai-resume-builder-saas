export interface ResumeTemplateDescriptor {
  id: string;
  name: string;
  category: 'classic' | 'modern' | 'executive' | 'creative' | 'ats';
  supportsDirectEditing: boolean;
  previewImage: string;
}

export const TEMPLATE_TARGET_COUNT = 50;

export const starterTemplates: ResumeTemplateDescriptor[] = [
  {
    id: 'classic-01',
    name: 'Classic Professional',
    category: 'classic',
    supportsDirectEditing: true,
    previewImage: '/assets/templates/classic-01.png'
  }
];
