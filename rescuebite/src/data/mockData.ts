// rescuebite/src/data/mockData.ts

export interface Donation {
  id: string
  title: string
  description: string
  type: 'food' | 'items'
  quantity: number
  expiresAt: string
  status: 'available' | 'claimed' | 'completed' | 'expired'
  location: {
    lat: number
    lng: number
    address: string
  }
  donor: {
    id: string
    name: string
    type: 'restaurant' | 'donor'
  }
  claimedBy?: {
    id: string
    name: string
  }
}

export const mockDonations: Donation[] = [
  {
    id: '1',
    title: 'Fresh Vegetables Pack',
    description: '20kg of fresh vegetables - carrots, spinach, tomatoes',
    type: 'food',
    quantity: 20,
    expiresAt: '2026-02-10T18:00:00Z',
    status: 'available',
    location: {
      lat: 13.0827,
      lng: 80.2707,
      address: 'T. Nagar, Chennai'
    },
    donor: {
      id: '1',
      name: 'Green Bites Restaurant',
      type: 'restaurant'
    }
  },
  {
    id: '2',
    title: 'Cooked Rice Meals',
    description: '50 packets of cooked rice meals',
    type: 'food',
    quantity: 50,
    expiresAt: '2026-02-08T12:00:00Z',
    status: 'claimed',
    location: {
      lat: 13.0277,
      lng: 80.2090,
      address: 'Anna Nagar, Chennai'
    },
    donor: {
      id: '1',
      name: 'Tasty Corner',
      type: 'restaurant'
    },
    claimedBy: {
      id: '2',
      name: 'Feed Chennai NGO'
    }
  }
]

export const mockStats = {
  totalDonations: 1247,
  foodSaved: 15623,
  ngosActive: 23,
  restaurantsActive: 45,
  kgSaved: 23450
}

export const mockUsers = {
  restaurants: [
    { id: '1', name: 'Green Bites', fssai: '12345678901234', verified: true },
    { id: '2', name: 'Tasty Corner', fssai: '98765432109876', verified: false }
  ],
  ngos: [
    { id: '1', name: 'Feed Chennai', regNumber: 'NGO/CH/2025/001', verified: true },
    { id: '2', name: 'Hunger Zero', regNumber: 'NGO/TN/2025/002', verified: false }
  ]
}