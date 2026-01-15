
import { Product, BodyProfile } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ethereal Silk Midi',
    brand: 'LUMIÈRE',
    price: 145.00,
    rating: 4.9,
    reviewsCount: 124,
    category: 'Dresses',
    is3DReady: true,
    targetGender: 'Female',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    name: 'Floral Sundress',
    brand: 'ZARA',
    price: 29.99,
    rating: 4.5,
    reviewsCount: 320,
    category: 'Dresses',
    targetGender: 'Female',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaV9bf_RD8-bEAb2Y_n2XCPEu6-FRjp5RfQYrnqL2yq10XSXv8LcPqYF8OYju76JM6G1GrPZfaYdXNhahmOEtQ6IF9piDmuQvmdIXMIO2KiwTzlwHNI7b_5_Mn0qaay-LLi0Lws1Uf3M7eAKQC9Gr1POMoaDHeXFipngLqhKW1GjKY6cZ4neowLg6SlWMlmyMtTSQzFaENgcB4Kt9nswyFL1ASO_VZk_CKBcSs92TaVELZQ5wlGks5O83KM4OnliCO135c9VeR1-M'
  },
  {
    id: '3',
    name: 'Midnight Silk Slip I',
    brand: 'ZARA',
    price: 89.00,
    rating: 4.8,
    reviewsCount: 124,
    category: 'Dresses',
    is3DReady: true,
    targetGender: 'Female',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '4',
    name: 'Modern Blazer',
    brand: 'MANGO',
    price: 120.00,
    rating: 4.6,
    reviewsCount: 45,
    category: 'Outerwear',
    targetGender: 'Female',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '5',
    name: 'Urban Hoodie',
    brand: 'NIKE',
    price: 89.99,
    rating: 4.7,
    reviewsCount: 156,
    category: 'Casual',
    is3DReady: true,
    targetGender: 'Male',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80'
  }
];

export const MOCK_PROFILES: BodyProfile[] = [
  {
    id: 'p1',
    name: 'Jane',
    gender: 'Female',
    heightCm: 168,
    weightKg: 59,
    heightFt: "5'6\"",
    weightLbs: "130 lbs",
    isDefault: true,
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcvL6OJRPkbLZQkeuNS_z3xrs_rJFTbf1MSlkFvKSho0Zk7fKd7I0qaMsq4TlBBGAdSAZbECzyYOEfngK4gkd4x_DeVw3PctbcY0feni01ACHO6SFB92VsyfMq6toDHnMeoAcZ1p6JhNAqrWKIEON1zLO6lpTHk-O8lCmOvddXdD2EZcdPHbb3NRJtSQGwXrWGzmR3DFx8W08LYoVmFJiO9bhiAHhLyk1lGaS4wpEFQ20-NPA_zoUB-rAGADt1h2WgPn68eR0b8t4'
  }
];
