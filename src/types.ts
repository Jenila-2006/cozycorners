export interface Seller {
  id: string;
  name: string;
  image: string;
  phone: string;
  email: string;
  rating: number;
  experience: string;
  propertiesCount: number;
}

export interface Property {
  id: string;
  name: string;
  type: 'House' | 'Apartment' | 'Villa' | 'Land' | 'Commercial';
  price: number;
  location: string;
  area: string; // e.g. "4,200 sq ft" or "5.5 Acres"
  bedrooms: number | null; // e.g. null for land/commercial
  bathrooms: number | null;
  sellerId: string;
  description: string;
  image: string; // Primary image
  gallery: string[]; // Set of nice pictures
  amenities: string[];
  status: 'Ready to Move' | 'Under Construction' | 'New Listing';
  featured: boolean;
  yearBuilt: number;
  nearbyPlaces: {
    schools: string;
    hospitals: string;
    shopping: string;
    transport: string;
  };
  coordinates: {
    x: number; // For interactive visual mock map
    y: number;
  };
  geographicalDistance: {
    metro: string;
    airport: string;
    center: string;
  };
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  comment: string;
  image: string;
  rating: number;
  propertyPurchased: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface LocationInfo {
  id: string;
  name: string;
  image: string;
  description: string;
  avgPrice: string;
  listingsCount: number;
}
