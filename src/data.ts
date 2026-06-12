import { Property, Seller, Service, Testimonial, FAQ, LocationInfo } from './types';

export const sellers: Seller[] = [
  {
    id: 's1',
    name: 'Sarah Jenkins',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    phone: '+1 (555) 489-3291',
    email: 'sarah.j@cozycorners.com',
    rating: 4.9,
    experience: '12 Years',
    propertiesCount: 8
  },
  {
    id: 's2',
    name: 'David Chen',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
    phone: '+1 (555) 302-8571',
    email: 'david.chen@cozycorners.com',
    rating: 4.8,
    experience: '9 Years',
    propertiesCount: 5
  },
  {
    id: 's3',
    name: 'Elena Rostova',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    phone: '+1 (555) 724-1188',
    email: 'elena.rostova@cozycorners.com',
    rating: 5.0,
    experience: '15 Years',
    propertiesCount: 6
  }
];

export const properties: Property[] = [
  {
    id: 'p1',
    name: 'Aura Heights Luxury Family Villa',
    type: 'Villa',
    price: 3450000,
    location: 'Coastal Bay, Sector 4',
    area: '5,800 sq ft',
    bedrooms: 5,
    bathrooms: 6,
    sellerId: 's1',
    description: 'Immerse yourself in unmatched elegance with Aura Heights, an architecturally distinct 5-bedroom villa perched gracefully along Coastal Bay. This masterly designed residence features double-height ceilings, a state-of-the-art climate-controlled saltwater infinity pool, custom Italian marble flooring, and panoramic, wall-to-ceiling glass panel windows looking over the sea. Perfect for elite families wishing premium modern living in a secure private enclave.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Swimming Pool', 'Smart Home System', 'Wine Cellar', 'Private Beach Access', 'Furnished', 'Security', 'Garage'],
    status: 'Ready to Move',
    featured: true,
    yearBuilt: 2024,
    nearbyPlaces: {
      schools: 'Coastal Bay International School (0.5 miles)',
      hospitals: 'Mercy Peninsula Medical Center (1.2 miles)',
      shopping: 'Elite Harbor Retail Galleria (0.8 miles)',
      transport: 'Metro Express Bay Line (0.3 miles)'
    },
    coordinates: { x: 30, y: 45 },
    geographicalDistance: {
      metro: '5 mins walk',
      airport: '20 mins drive',
      center: '12 mins drive'
    }
  },
  {
    id: 'p2',
    name: 'Skyline Vista Modern City Apartment',
    type: 'Apartment',
    price: 920000,
    location: 'Metropolis Center, Penthouse Row',
    area: '1,850 sq ft',
    bedrooms: 2,
    bathrooms: 2,
    sellerId: 's2',
    description: 'Elevate your urban lifestyle in this premium 2-bedroom city apartment featuring high-concept spatial layouts and stunning, unobstructed sunset views over the metropolitan skyline. Includes custom integrated smart-appliances, premium hardwood oak flooring, a deep spa soaking tub, and custom acoustic soundproofing. Residents enjoy premium access to the skyscraper’s full-floor gym, private cinema room, and concierge lounge.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Concierge 24/7', 'Rooftop Lounge', 'Fitness Gym', 'Security', 'Parking', 'Furnished'],
    status: 'New Listing',
    featured: true,
    yearBuilt: 2025,
    nearbyPlaces: {
      schools: 'Metropolitan Academy of Art & Sciences (0.2 miles)',
      hospitals: 'City Central Memorial (0.4 miles)',
      shopping: 'The Core Shopping Plaza (0.1 miles)',
      transport: 'Union Transit Grand Station (0.1 miles)'
    },
    coordinates: { x: 75, y: 25 },
    geographicalDistance: {
      metro: '1 min walk',
      airport: '15 mins drive',
      center: '0 mins walk'
    }
  },
  {
    id: 'p3',
    name: 'Centennial Commercial Office Space',
    type: 'Commercial',
    price: 4950000,
    location: 'Metropolis Center, Financial Hub',
    area: '12,500 sq ft',
    bedrooms: null,
    bathrooms: 4,
    sellerId: 's2',
    description: 'This grand single-floor corporate level offers high-performance team spaces, double-glazed soundproof glass walls, open layout desk arrays, private presentation rooms, and an executive high-definition projection theater. Fully suited for enterprise offices, co-working operators, or financial institutions looking to position themselves in the heart of our commercial district.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497366116403-f93047e78000?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['High-speed Fiber', 'Conference Rooms', 'Server Infrastructure', '24/7 Building Access', 'Valet Parking', 'Security'],
    status: 'Ready to Move',
    featured: false,
    yearBuilt: 2022,
    nearbyPlaces: {
      schools: 'Corporate Leadership Academy (0.6 miles)',
      hospitals: 'Financial District Health Clinic (0.2 miles)',
      shopping: 'The Plaza Complex (0.3 miles)',
      transport: 'Metro Center Hub Terminal (0.1 miles)'
    },
    coordinates: { x: 80, y: 35 },
    geographicalDistance: {
      metro: '1 min walk',
      airport: '18 mins drive',
      center: '2 mins walk'
    }
  },
  {
    id: 'p4',
    name: 'Amber Ridge Residential Estate Land',
    type: 'Land',
    price: 650000,
    location: 'Aspen Ridge, Whispering Pines Road',
    area: '2.4 Acres',
    bedrooms: null,
    bathrooms: null,
    sellerId: 's3',
    description: 'An exceptional custom residential parcel offering a perfectly level clearing framed by aged giant oak pines. Positioned beautifully within our restricted hillside conservation area, this expansive lot presents a breathtaking elevated views of the entire alpine basin. Ideal for an architect-driven premium mountain retreat, vacation cabin, or generational estate.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Water Connection Ready', 'Survey Completed', 'Paved Road Access', 'Underground Electrical Lines'],
    status: 'New Listing',
    featured: false,
    yearBuilt: 2026,
    nearbyPlaces: {
      schools: 'Aspen Valley Prep (2.1 miles)',
      hospitals: 'Summit Emergency Health (4.0 miles)',
      shopping: 'Alpine General Emporium (1.5 miles)',
      transport: 'Mountain Rail Shuttle Station (1.8 miles)'
    },
    coordinates: { x: 20, y: 15 },
    geographicalDistance: {
      metro: '15 mins drive',
      airport: '45 mins drive',
      center: '12 mins drive'
    }
  },
  {
    id: 'p5',
    name: 'Whispering Vines organic Farm Land',
    type: 'Land',
    price: 1250000,
    location: 'Sunny Meadows, Valley East',
    area: '18 Acres',
    bedrooms: null,
    bathrooms: null,
    sellerId: 's3',
    description: 'Own a pristine piece of highly fertile, natural volcanic soil. Whispering Vines Vineyard features a gentle southern slope, premium natural artesian well access, active organic certifications, and modern fencing. Suited perfectly for vineyard operations, artisanal farming, estate equestrian layouts, or a private rural farmhouse homestead.',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Artesian Well', 'Fenced Fringing', 'Utility Outhouse', 'Organic Agricultural Permit'],
    status: 'Ready to Move',
    featured: true,
    yearBuilt: 2021,
    nearbyPlaces: {
      schools: 'Sunny Meadows Community School (4.5 miles)',
      hospitals: 'County General Clinic (8.2 miles)',
      shopping: 'Meadows Farmer Center (3.0 miles)',
      transport: 'Route 66 Interstate Access (1.1 miles)'
    },
    coordinates: { x: 50, y: 70 },
    geographicalDistance: {
      metro: '25 mins drive',
      airport: '35 mins drive',
      center: '20 mins drive'
    }
  },
  {
    id: 'p6',
    name: 'Serene Sanctuary Hilltop Villa',
    type: 'Villa',
    price: 2100000,
    location: 'Aspen Ridge, Summit Peak',
    area: '4,200 sq ft',
    bedrooms: 4,
    bathrooms: 4.5,
    sellerId: 's1',
    description: 'Nestled on the prestigious highest point of Aspen Ridge, this alpine masterpiece merges organic materials with ultra-modern comforts. Built with ancient hand-selected cedar logs, stone walls, and smart thermal glazing, it offers dramatic vistas of snowcapped valleys. Enjoy cozy indoor double-sided stone fireplaces, an outdoor cedar hot tub, and chef’s marble kitchen.',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Outdoor Hot Tub', 'Fireplace', 'Wine Cellar', 'Smart Thermal Glass', 'Security', 'Garage'],
    status: 'Ready to Move',
    featured: false,
    yearBuilt: 2023,
    nearbyPlaces: {
      schools: 'Aspen Valley Prep (1.8 miles)',
      hospitals: 'Summit Emergency Health (2.5 miles)',
      shopping: 'Luxury Ridge Village (1.2 miles)',
      transport: 'Ridge Ski Lift & Transit Link (0.5 miles)'
    },
    coordinates: { x: 15, y: 25 },
    geographicalDistance: {
      metro: '10 mins drive',
      airport: '40 mins drive',
      center: '8 mins drive'
    }
  },
  {
    id: 'p7',
    name: 'Cascade Meadows Modern Family House',
    type: 'House',
    price: 850000,
    location: 'Sunny Meadows, Cedar Lane',
    area: '3,100 sq ft',
    bedrooms: 4,
    bathrooms: 3,
    sellerId: 's1',
    description: 'A beautiful contemporary house featuring open concepts, low maintenance eco-roof garden options, child-and-pet safe backyards, and energy star certified geothermal heating. This is the absolute benchmark for modern eco-friendly family comfort in a calm neighborhood with leafy tree linings.',
    image: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Garden', 'Geothermal Heating', 'Solar Electric Array', 'Fenced Backyard', 'Parking'],
    status: 'Under Construction',
    featured: false,
    yearBuilt: 2026,
    nearbyPlaces: {
      schools: 'Sunny Meadows Elementary (0.4 miles)',
      hospitals: 'Sunny Valley Medical (2.2 miles)',
      shopping: 'Meadows Family Retail Center (1.0 miles)',
      transport: 'Meadows Transit Bus stop (0.1 miles)'
    },
    coordinates: { x: 55, y: 60 },
    geographicalDistance: {
      metro: '15 mins drive',
      airport: '30 mins drive',
      center: '12 mins drive'
    }
  },
  {
    id: 'p8',
    name: 'Elysian High-Rise Modern Studio Room',
    type: 'Apartment',
    price: 490000,
    location: 'Metropolis Center, South Boulevard',
    area: '920 sq ft',
    bedrooms: 1,
    bathrooms: 1,
    sellerId: 's2',
    description: 'An exquisitely organized bachelor or creative studio layout inside the renowned Elysian Center. Boasting clever convertible space widgets, pull-out partitions, complete custom audio control integration, and access to premium spa services, standard within the development.',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Infinity Indoor Gym', 'Convertible Murphys Wall', 'Security', 'Electric Chargers'],
    status: 'Ready to Move',
    featured: false,
    yearBuilt: 2024,
    nearbyPlaces: {
      schools: 'Metropolitan Academy (0.8 miles)',
      hospitals: 'City Central Memorial (0.9 miles)',
      shopping: 'South Crossing Malls (0.2 miles)',
      transport: 'Metro Line South (0.1 miles)'
    },
    coordinates: { x: 70, y: 40 },
    geographicalDistance: {
      metro: '2 mins walk',
      airport: '17 mins drive',
      center: '5 mins walk'
    }
  }
];

export const services: Service[] = [
  {
    id: 'serv1',
    title: 'Property Buying Assistance',
    description: 'We accompany you from the very first spatial exploration until the handover of keys, ensuring a safe, stress-free, and delightful transaction.',
    iconName: 'Home'
  },
  {
    id: 'serv2',
    title: 'Property Selling & Marketing',
    description: 'Maximizing your property’s valuation through international luxury listings placement, rich custom descriptive material, and high-tech aerial captures.',
    iconName: 'DollarSign'
  },
  {
    id: 'serv3',
    title: 'Rigorous Property Verification',
    description: 'Each listings listed with CozyCorners undergoes exhaustive legal checks, title tracing, and zoning confirmations, giving you absolute clarity.',
    iconName: 'CheckCircle'
  },
  {
    id: 'serv4',
    title: 'Expert Real Estate Consultation',
    description: 'Access tailored advice based on macro-economic shifts, regional developmental charts, and tax structuring considerations.',
    iconName: 'TrendingUp'
  },
  {
    id: 'serv5',
    title: 'Investment Guidance & Portfolios',
    description: 'Identify high-yielding residential developments, farm lands, or multi-family assets tailored to hit your absolute financial goals.',
    iconName: 'Briefcase'
  },
  {
    id: 'serv6',
    title: 'Premium Property Valuation',
    description: 'Using high-fidelity machine assessment tools and local human experts to define the true fair-market value of your properties.',
    iconName: 'Percent'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Julianne & Robert Vance',
    role: 'Tech Directors & Investors',
    comment: 'The transparency at CozyCorners is beyond belief. Elena verified the whole history of our premium vineyard of 18 Acres before we even had the chance to ask. An elite, world-class experience.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    propertyPurchased: 'Whispering Vines organic Farm Land'
  },
  {
    id: 't2',
    clientName: 'Marcus Sterling',
    role: 'Venture Capitalist',
    comment: 'Sarah and her team handled the transfer of our beachfront villa under full private NDA. I cannot recommend them enough for their attention to discrete detail, elegant layouts, and quick responses.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    propertyPurchased: 'Aura Heights Luxury Family Villa'
  },
  {
    id: 't3',
    clientName: 'Clarissa Montgomery',
    role: 'Architect & Designer',
    comment: 'We purchased our loft through David. CozyCorners truly understands the intersection of bold design, architectural honesty, and premium locations.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    propertyPurchased: 'Skyline Vista Modern Apartments'
  }
];

export const locationInfos: LocationInfo[] = [
  {
    id: 'loc1',
    name: 'Coastal Bay',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80',
    description: 'Sun-drenched ocean panoramic views with pristine secure beachfront access. The absolute gold standard for seaside luxury living.',
    avgPrice: '$2.8M - $6.5M',
    listingsCount: 24
  },
  {
    id: 'loc2',
    name: 'Metropolis Center',
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=500&q=80',
    description: 'At the beating heart of business, finance, culture, and Michelin-starred dining. The ultimate spot for sky-high penthouse lifestyle.',
    avgPrice: '$850k - $3.2M',
    listingsCount: 42
  },
  {
    id: 'loc3',
    name: 'Aspen Ridge',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=500&q=80',
    description: 'Encircled by majestic, towering cedar forests and crisp mountain winds. Ideal for gorgeous snow retreats and summer hiking cabins.',
    avgPrice: '$1.2M - $4.5M',
    listingsCount: 18
  },
  {
    id: 'loc4',
    name: 'Sunny Meadows',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=500&q=80',
    description: 'Peaceful rolling grassy valley sides, clear crystal morning-mist streams, and fertile ground. Perfect family layouts or organic vineyards.',
    avgPrice: '$350k - $1.5M',
    listingsCount: 15
  }
];

export const faqs: FAQ[] = [
  {
    id: 'fq1',
    question: 'How do I search for properties?',
    answer: 'Simply use our header search bar, home page search box, or property filter system. You can narrow down listings based on property category, spatial requirements, price range, precise city region, and key premium amenities.'
  },
  {
    id: 'fq2',
    question: 'How can I contact a seller?',
    answer: 'Once you click "View Details" on any property, the verified listing seller’s full profile card will be displayed inside. You can send a message directly using our integrated inquiry form, call them directly using the "Call Now" buttons, or schedule an in-person meeting.'
  },
  {
    id: 'fq3',
    question: 'Are properties verified?',
    answer: 'Yes, 100%. CozyCorners prides itself on strict architectural honesty. Each listing on our network is manually scrubbed by our team of certified on-site inspectors. We verify titles, construction permits, soil composition (for lands), and coordinate surveys before publishing.'
  },
  {
    id: 'fq4',
    question: 'How do I schedule a property visit?',
    answer: 'You can select "Schedule Visit" from inside any listing detail page. Fill in your preferred date, hour, and contact credentials. Our verified seller will get in touch with you within 2 hours to confirm your private vehicle escort service and scheduling.'
  },
  {
    id: 'fq5',
    question: 'Can I compare multiple properties?',
    answer: 'Yes! We have a built-in comparison tool. You can press the tiny comparison pin icon in any property card, choose up to 3 listings side-by-side, and explore their differences in price, area size, bedroom metrics, and detailed luxury facilities.'
  },
  {
    id: 'fq6',
    question: 'What documents are needed before buying?',
    answer: 'For a swift transaction, we recommend preparing (1) Proof of Identity & Passport credentials, (2) Active pre-approval letter from a verified regional bank or funds statement, and (3) Signed intent form. CozyCorners provides complete legal support to process escrow paperwork.'
  },
  {
    id: 'fq7',
    question: 'How is property pricing decided?',
    answer: 'Pricing is based on local comparative market evaluations, architectural grade, nearby facilities, regional infrastructure plans, and independent certified surveys. We strive for absolute transparency with no hidden administrative markups.'
  },
  {
    id: 'fq8',
    question: 'Can I list my property for sale?',
    answer: 'Absolutely. You can get in touch with our staff via our Contact page or inquiry lines. We will assign one of our senior partners to audit your estate, prepare virtual property catalogs, and highlight it on CozyCorners to elite buyers globally.'
  }
];
