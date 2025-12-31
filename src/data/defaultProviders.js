// Default famous providers data for when no results found
export const defaultProviders = [
  {
    _id: 'default-1',
    businessName: 'Expert Plumbing Solutions',
    serviceCategory: 'plumbing',
    description: 'Leading plumbing service with 20+ years of experience. Specialized in emergency repairs, installations, and maintenance. Available 24/7 for urgent needs.',
    experience: 20,
    hourlyRate: 55,
    phone: '+1-555-1001',
    email: 'expert.plumbing@helpmeout.com',
    address: {
      street: '123 Service Avenue',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      fullAddress: '123 Service Avenue, New York, NY 10001'
    },
    availability: 'available',
    rating: 4.9,
    totalReviews: 342,
    verified: true
  },
  {
    _id: 'default-plumb-2',
    businessName: 'QuickFix Plumbing Co.',
    serviceCategory: 'plumbing',
    description: 'Fast and reliable plumbing services including leak repairs, pipe replacements, and bathroom fittings.',
    experience: 14,
    hourlyRate: 50,
    phone: '+1-555-1011',
    email: 'quickfix.plumbing@helpmeout.com',
    address: {
      street: '78 Water Street',
      city: 'Boston',
      state: 'MA',
      zipCode: '02108',
      fullAddress: '78 Water Street, Boston, MA 02108'
    },
    availability: 'available',
    rating: 4.7,
    totalReviews: 210,
    verified: true
  },
  {
    _id: 'default-const-1',
    businessName: 'Premier Construction Group',
    serviceCategory: 'construction',
    description: 'Full-service construction company handling residential and commercial projects. Licensed, insured, and committed to quality craftsmanship.',
    experience: 25,
    hourlyRate: 75,
    phone: '+1-555-1002',
    email: 'premier.construction@helpmeout.com',
    address: {
      street: '456 Builders Lane',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90001',
      fullAddress: '456 Builders Lane, Los Angeles, CA 90001'
    },
    availability: 'available',
    rating: 4.8,
    totalReviews: 289,
    verified: true
  },
   {
    _id: 'default-const-2',
    businessName: 'Urban Build Contractors',
    serviceCategory: 'construction',
    description: 'Modern construction and renovation experts delivering projects on time with superior quality.',
    experience: 18,
    hourlyRate: 70,
    phone: '+1-555-1022',
    email: 'urbanbuild@helpmeout.com',
    address: {
      street: '89 Skyline Blvd',
      city: 'San Diego',
      state: 'CA',
      zipCode: '92101',
      fullAddress: '89 Skyline Blvd, San Diego, CA 92101'
    },
    availability: 'available',
    rating: 4.6,
    totalReviews: 174,
    verified: true
  },
  {
    _id: 'default-drive-1',
    businessName: 'Reliable Driving Services',
    serviceCategory: 'driving',
    description: 'Professional driving services for personal, business, and special events. Safe, punctual, and courteous drivers with excellent track record.',
    experience: 12,
    hourlyRate: 40,
    phone: '+1-555-1003',
    email: 'reliable.driving@helpmeout.com',
    address: {
      street: '789 Transport Road',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
      fullAddress: '789 Transport Road, Chicago, IL 60601'
    },
    availability: 'available',
    rating: 4.7,
    totalReviews: 198,
    verified: true
  },
   {
    _id: 'default-drive-2',
    businessName: 'SafeRide Chauffeurs',
    serviceCategory: 'driving',
    description: 'Premium chauffeur services for corporate travel, airport transfers, and special occasions.',
    experience: 10,
    hourlyRate: 45,
    phone: '+1-555-1033',
    email: 'saferide@helpmeout.com',
    address: {
      street: '56 Fleet Street',
      city: 'Dallas',
      state: 'TX',
      zipCode: '75201',
      fullAddress: '56 Fleet Street, Dallas, TX 75201'
    },
    availability: 'available',
    rating: 4.8,
    totalReviews: 165,
    verified: true
  },
  {
    _id: 'default-elec-1',
    businessName: 'Spark Electrical Experts',
    serviceCategory: 'electrical',
    description: 'Licensed electricians providing comprehensive electrical services. From installations to repairs, we ensure safety and quality in every job.',
    experience: 18,
    hourlyRate: 65,
    phone: '+1-555-1004',
    email: 'spark.electrical@helpmeout.com',
    address: {
      street: '321 Power Street',
      city: 'Houston',
      state: 'TX',
      zipCode: '77001',
      fullAddress: '321 Power Street, Houston, TX 77001'
    },
    availability: 'available',
    rating: 4.9,
    totalReviews: 267,
    verified: true
  },
{
    _id: 'default-elec-2',
    businessName: 'BrightWire Electrical',
    serviceCategory: 'electrical',
    description: 'Affordable and efficient electrical services for homes and small businesses.',
    experience: 11,
    hourlyRate: 60,
    phone: '+1-555-1044',
    email: 'brightwire@helpmeout.com',
    address: {
      street: '14 Voltage Ave',
      city: 'San Jose',
      state: 'CA',
      zipCode: '95101',
      fullAddress: '14 Voltage Ave, San Jose, CA 95101'
    },
    availability: 'available',
    rating: 4.6,
    totalReviews: 142,
    verified: true
  },

  {
    _id: 'default-clean-1',
    businessName: 'Elite Cleaning Services',
    serviceCategory: 'cleaning',
    description: 'Premium cleaning services for homes and offices. Eco-friendly products, thorough service, and satisfaction guaranteed.',
    experience: 10,
    hourlyRate: 35,
    phone: '+1-555-1005',
    email: 'elite.cleaning@helpmeout.com',
    address: {
      street: '654 Clean Avenue',
      city: 'Phoenix',
      state: 'AZ',
      zipCode: '85001',
      fullAddress: '654 Clean Avenue, Phoenix, AZ 85001'
    },
    availability: 'available',
    rating: 4.6,
    totalReviews: 156,
    verified: true
  },

   {
    _id: 'default-clean-2',
    businessName: 'FreshNest Cleaners',
    serviceCategory: 'cleaning',
    description: 'Deep cleaning and regular housekeeping services with trained professionals.',
    experience: 8,
    hourlyRate: 32,
    phone: '+1-555-1055',
    email: 'freshnest@helpmeout.com',
    address: {
      street: '77 Shine Road',
      city: 'Denver',
      state: 'CO',
      zipCode: '80201',
      fullAddress: '77 Shine Road, Denver, CO 80201'
    },
    availability: 'available',
    rating: 4.5,
    totalReviews: 121,
    verified: true
  },

  {
    _id: 'default-paint-1',
    businessName: 'Master Painters Pro',
    serviceCategory: 'painting',
    description: 'Professional painting services for interior and exterior projects. Expert color consultation and flawless finish guaranteed.',
    experience: 15,
    hourlyRate: 45,
    phone: '+1-555-1006',
    email: 'master.painters@helpmeout.com',
    address: {
      street: '987 Color Lane',
      city: 'Philadelphia',
      state: 'PA',
      zipCode: '19101',
      fullAddress: '987 Color Lane, Philadelphia, PA 19101'
    },
    availability: 'available',
    rating: 4.8,
    totalReviews: 203,
    verified: true
  },
  {
    _id: 'default-paint-2',
    businessName: 'ColorCraft Painting',
    serviceCategory: 'painting',
    description: 'Creative painting solutions for homes, offices, and commercial spaces.',
    experience: 9,
    hourlyRate: 42,
    phone: '+1-555-1066',
    email: 'colorcraft@helpmeout.com',
    address: {
      street: '22 Palette Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94101',
      fullAddress: '22 Palette Street, San Francisco, CA 94101'
    },
    availability: 'available',
    rating: 4.7,
    totalReviews: 134,
    verified: true
  }

];









