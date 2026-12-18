export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  link?: string;
  details?: string;
  outcome?: string;
  previewTheme?: 'web' | 'mobile' | 'enterprise' | 'ai' | 'crm' | 'erp';
}
