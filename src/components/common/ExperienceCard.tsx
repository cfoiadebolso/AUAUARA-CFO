import React from 'react'
import { MapPin, Clock, Users, Heart, Star } from 'lucide-react'
import { Card, Badge, Avatar, Rating, Button } from '../ui'
import { cn } from '../../utils/cn'
import type { Experience } from '../../types'

interface ExperienceCardProps {
  experience: Experience
  variant?: 'default' | 'compact' | 'featured'
  showProvider?: boolean
  onFavorite?: (experienceId: string) => void
  isFavorited?: boolean
  className?: string
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  experience,
  variant = 'default',
  showProvider = true,
  onFavorite,
  isFavorited = false,
  className,
}) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (onFavorite) {
      onFavorite(experience.id)
    }
  }

  const formatPrice = (price: typeof experience.price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: price.currency,
    }).format(price.amount)
  }

  if (variant === 'compact') {
    return (
      <Card 
        variant="elevated" 
        padding="none" 
        hoverable 
        className={cn('group overflow-hidden', className)}
      >
        <div className="relative">
          <img
            src={experience.images[0]}
            alt={experience.title}
            className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <button
            onClick={handleFavoriteClick}
            className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all"
          >
            <Heart
              className={cn(
                'h-4 w-4',
                isFavorited
                  ? 'fill-red-500 text-red-500'
                  : 'text-gray-600 hover:text-red-500'
              )}
            />
          </button>
          <Badge
            variant="primary"
            size="sm"
            className="absolute top-3 left-3"
          >
            {experience.category.name}
          </Badge>
        </div>

        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary-600 transition-colors">
              {experience.title}
            </h3>
            <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
              <MapPin className="h-3 w-3" />
              <span>{experience.location.city}, {experience.location.state}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Rating rating={experience.rating} reviewCount={experience.reviewCount} size="sm" />
            <div className="text-right">
              <div className="text-lg font-bold text-primary-600">
                {formatPrice(experience.price)}
              </div>
              <div className="text-xs text-gray-500">
                por {experience.price.per === 'person' ? 'pessoa' : 'grupo'}
              </div>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card 
      variant="elevated" 
      padding="none" 
      hoverable 
      className={cn('group overflow-hidden', className)}
    >
      <div className="relative">
        <img
          src={experience.images[0]}
          alt={experience.title}
          className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <button
          onClick={handleFavoriteClick}
          className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg"
        >
          <Heart
            className={cn(
              'h-5 w-5',
              isFavorited
                ? 'fill-red-500 text-red-500'
                : 'text-gray-600 hover:text-red-500'
            )}
          />
        </button>
        <Badge
          variant="primary"
          className="absolute top-4 left-4"
        >
          {experience.category.name}
        </Badge>
        
        {experience.price.discounts && experience.price.discounts.length > 0 && (
          <Badge
            variant="error"
            className="absolute top-16 left-4"
          >
            -{experience.price.discounts[0].percentage}% OFF
          </Badge>
        )}
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h3 className="font-semibold text-xl line-clamp-2 group-hover:text-primary-600 transition-colors mb-2">
            {experience.title}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2">
            {experience.shortDescription}
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{experience.location.city}, {experience.location.state}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{experience.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>Até {experience.maxParticipants} pessoas</span>
          </div>
        </div>

        {showProvider && (
          <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
            <Avatar
              src={experience.provider.avatar}
              fallback={experience.provider.name}
              size="sm"
            />
            <div className="flex-1">
              <p className="font-medium text-sm">{experience.provider.name}</p>
              <div className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs text-gray-600">
                  {experience.provider.rating} • {experience.provider.experienceCount} experiências
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <Rating rating={experience.rating} reviewCount={experience.reviewCount} size="sm" />
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-600">
              {formatPrice(experience.price)}
            </div>
            <div className="text-sm text-gray-500">
              por {experience.price.per === 'person' ? 'pessoa' : 'grupo'}
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Button variant="outline" className="flex-1">
            Ver Detalhes
          </Button>
          <Button variant="primary" className="flex-1">
            Reservar Agora
          </Button>
        </div>
      </div>
    </Card>
  )
}