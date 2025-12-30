
export type Category = 'All' | 'Residential' | 'Commercial' | 'Cultural' | 'Interior' | 'Urban Planning' | 'Competition';

export interface Project {
  id: string;
  title: string;
  location: string;
  category: Category;
  year: string;
  image: string;
  isFeatured?: boolean;
  client?: string;
  description?: string;
  tech?: string[];
  gallery?: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}
