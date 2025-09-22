export interface Experience {
  id: string
  title: string
  description: string
  shortDescription: string
  category: ExperienceCategory
  location: Location
  price: Price
  duration: string
  difficulty: 'Fácil' | 'Moderado' | 'Difícil'
  rating: number
  reviewCount: number
  images: string[]
  videos?: string[]
  included: string[]
  whatToBring: string[]
  provider: Provider
  availability: Date[]
  maxParticipants: number
  cancellationPolicy: string
  tags: string[]
}

export interface ExperienceCategory {
  id: string
  name: string
  slug: string
  icon?: string
}

export interface Location {
  id: string
  city: string
  state: string
  address?: string
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface Price {
  amount: number
  currency: string
  per: 'person' | 'group'
  discounts?: Discount[]
}

export interface Discount {
  type: 'early_bird' | 'group' | 'loyalty'
  percentage: number
  minQuantity?: number
  validUntil?: Date
}

export interface Provider {
  id: string
  name: string
  avatar?: string
  rating: number
  experienceCount: number
  yearsExperience: number
  description: string
  verified: boolean
  contact: {
    phone?: string
    email?: string
    whatsapp?: string
  }
}

export interface Review {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  comment: string
  photos?: string[]
  date: Date
  experienceId: string
  providerResponse?: {
    comment: string
    date: Date
  }
  helpful: number
  travelerType: 'Solo' | 'Casal' | 'Família' | 'Amigos' | 'Negócios'
}

export interface Booking {
  id: string
  experienceId: string
  userId: string
  date: Date
  participants: number
  totalAmount: number
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  paymentStatus: 'pending' | 'paid' | 'refunded'
  paymentMethod: 'pix' | 'credit_card' | 'debit_card'
  createdAt: Date
  specialRequests?: string
  customerInfo: CustomerInfo
}

export interface CustomerInfo {
  name: string
  email: string
  phone: string
  cpf: string
  dietaryRestrictions?: string[]
  medicalConditions?: string[]
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  phone?: string
  cpf?: string
  preferences: UserPreferences
  bookings: Booking[]
  reviews: Review[]
  wishlist: string[]
  createdAt: Date
}

export interface UserPreferences {
  categories: string[]
  priceRange: {
    min: number
    max: number
  }
  locations: string[]
  notifications: {
    email: boolean
    sms: boolean
    push: boolean
  }
}

export interface SearchFilters {
  query?: string
  category?: string
  location?: string
  priceRange?: {
    min: number
    max: number
  }
  duration?: string
  difficulty?: string[]
  rating?: number
  dateRange?: {
    start: Date
    end: Date
  }
  sortBy?: 'relevance' | 'price_low' | 'price_high' | 'rating' | 'newest'
}

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
  errors?: string[]
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Component Props Types
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  fullWidth?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'bordered'
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  hoverable?: boolean
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}