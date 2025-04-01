export interface Banner {
  id: string;
  title: string;
  description: string;
  image_url: string;
  link_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface EWasteOption {
  id: string;
  name: string;
  weight_kg: number;
  description?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface EWasteQuantity {
  id: string;
  name: string;
  weight_kg: number;
  quantity: number;
}

export interface HomeContent {
  id: string;
  title: string;
  subtitle: string;
  video_url: string;
  video_thumbnail_url?: string;
  cta_button_text: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ... existing types ... 