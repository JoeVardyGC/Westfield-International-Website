export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface ChoiceCard {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon identifier
}

export interface AcademicLevel {
  id: string;
  name: string;
  ageGroup: string;
  description: string;
  fullDetails: string;
  image: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'classroom' | 'graduation' | 'excursions' | 'independence' | 'sports' | 'art' | 'choir';
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  relationship: 'Parent' | 'Alumni' | 'Student';
  image: string;
  rating: number;
  review: string;
}
