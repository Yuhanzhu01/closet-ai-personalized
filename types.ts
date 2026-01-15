
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: string;
  is3DReady?: boolean;
  targetGender: 'Female' | 'Male' | 'Unisex';
}

export interface BodyProfile {
  id: string;
  name: string;
  gender: string;
  heightCm: number;
  weightKg: number;
  heightFt: string;
  weightLbs: string;
  avatarUrl: string;
  isDefault?: boolean;
}

export type ViewMode = 'Standard' | 'Heatmap';

export enum Screen {
  LOGIN = 'login',
  MARKETPLACE = 'marketplace',
  PRODUCT_DETAIL = 'product_detail',
  ONBOARDING = 'onboarding',
  AVATAR_CUSTOMIZE = 'avatar_customize',
  OUTFIT_BUILDER = 'outfit_builder',
  BUNDLE_SUMMARY = 'bundle_summary',
  PROFILES = 'profiles',
  PROFILE_SETTINGS = 'profile_settings',
  REDIRECTION = 'redirection'
}
