
export enum ContentGoal {
  Information = 'Informasi',
  Education = 'Edukasi',
  Promotion = 'Promosi'
}

export enum TitleStyle {
  Informative = 'Informatif',
  MildClickbait = 'Clickbait Ringan',
  Professional = 'Profesional'
}

export enum Platform {
  Blog = 'Website / Blog',
  YouTube = 'YouTube',
  TikTok = 'TikTok',
  Instagram = 'Instagram',
  Marketplace = 'Marketplace',
  News = 'Portal Berita',
  LinkedIn = 'LinkedIn',
  Newsletter = 'Newsletter',
  Facebook = 'Facebook',
  Twitter = 'X (Twitter)'
}

export interface GeneratorConfig {
  topic: string;
  platforms: Platform[];
  goal: ContentGoal;
  style: TitleStyle;
  language: string;
}

export interface GeneratedTitle {
  text: string;
  platform: Platform;
}

export interface GenerationResult {
  [platform: string]: string[];
}
