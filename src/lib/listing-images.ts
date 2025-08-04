export type ListingCategory = 'restaurants' | 'shops' | 'services' | 'events'

export interface ListingImage {
  id: string
  category: ListingCategory
  title: string
  description: string
  imageUrl: string
  tags: string[]
}

export const restaurantImages: ListingImage[] = [
  {
    id: 'rest-1',
    category: 'restaurants',
    title: 'Seaside Bistro',
    description: 'Coastal dining with fresh seafood and ocean views',
    imageUrl: '/images/listings/restaurants/seaside-bistro.jpg',
    tags: ['seafood', 'fine dining', 'ocean view']
  },
  {
    id: 'rest-2',
    category: 'restaurants',
    title: 'Urban Kitchen',
    description: 'Modern fusion cuisine in the heart of downtown',
    imageUrl: '/images/listings/restaurants/urban-kitchen.jpg',
    tags: ['fusion', 'modern', 'downtown']
  },
  {
    id: 'rest-3',
    category: 'restaurants',
    title: 'Garden Cafe',
    description: 'Fresh organic ingredients in a garden setting',
    imageUrl: '/images/listings/restaurants/garden-cafe.jpg',
    tags: ['organic', 'vegetarian', 'outdoor']
  }
]

export const shopImages: ListingImage[] = [
  {
    id: 'shop-1',
    category: 'shops',
    title: 'Coastal Boutique',
    description: 'Beach-inspired fashion and accessories',
    imageUrl: '/images/listings/shops/coastal-boutique.jpg',
    tags: ['fashion', 'beachwear', 'accessories']
  },
  {
    id: 'shop-2',
    category: 'shops',
    title: 'Artisan Market',
    description: 'Local crafts and handmade goods',
    imageUrl: '/images/listings/shops/artisan-market.jpg',
    tags: ['handmade', 'local', 'crafts']
  },
  {
    id: 'shop-3',
    category: 'shops',
    title: 'Tech Hub',
    description: 'Latest gadgets and tech accessories',
    imageUrl: '/images/listings/shops/tech-hub.jpg',
    tags: ['electronics', 'gadgets', 'tech']
  }
]

export const serviceImages: ListingImage[] = [
  {
    id: 'serv-1',
    category: 'services',
    title: 'Ocean Spa',
    description: 'Luxury spa treatments with ocean views',
    imageUrl: '/images/listings/services/ocean-spa.jpg',
    tags: ['spa', 'wellness', 'luxury']
  },
  {
    id: 'serv-2',
    category: 'services',
    title: 'Digital Studio',
    description: 'Professional photography and digital services',
    imageUrl: '/images/listings/services/digital-studio.jpg',
    tags: ['photography', 'digital', 'studio']
  },
  {
    id: 'serv-3',
    category: 'services',
    title: 'Fitness Center',
    description: 'Modern gym with personal training',
    imageUrl: '/images/listings/services/fitness-center.jpg',
    tags: ['fitness', 'gym', 'training']
  }
]

export const eventImages: ListingImage[] = [
  {
    id: 'event-1',
    category: 'events',
    title: 'Beach Festival',
    description: 'Annual music and arts festival on the beach',
    imageUrl: '/images/listings/events/beach-festival.jpg',
    tags: ['music', 'festival', 'beach']
  },
  {
    id: 'event-2',
    category: 'events',
    title: 'Food Fair',
    description: 'Local food vendors and cooking demonstrations',
    imageUrl: '/images/listings/events/food-fair.jpg',
    tags: ['food', 'local', 'cooking']
  },
  {
    id: 'event-3',
    category: 'events',
    title: 'Art Walk',
    description: 'Monthly gallery tour and artist showcase',
    imageUrl: '/images/listings/events/art-walk.jpg',
    tags: ['art', 'gallery', 'local']
  }
]

export const allListingImages: Record<ListingCategory, ListingImage[]> = {
  restaurants: restaurantImages,
  shops: shopImages,
  services: serviceImages,
  events: eventImages
}

export function getImagesByCategory(category: ListingCategory): ListingImage[] {
  return allListingImages[category]
}

export function getAllImages(): ListingImage[] {
  return Object.values(allListingImages).flat()
}

export function getImageById(id: string): ListingImage | undefined {
  return getAllImages().find(image => image.id === id)
} 