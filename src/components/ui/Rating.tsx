import React from 'react'
import { Star } from 'lucide-react'
import { cn } from '../../utils/cn'

interface RatingProps {
  rating: number
  maxRating?: number
  size?: 'sm' | 'md' | 'lg'
  showNumber?: boolean
  reviewCount?: number
  interactive?: boolean
  onChange?: (rating: number) => void
  className?: string
}

const sizeMappings = {
  sm: 'h-3 w-3',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
}

const textSizeMappings = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
}

export const Rating: React.FC<RatingProps> = ({
  rating,
  maxRating = 5,
  size = 'md',
  showNumber = true,
  reviewCount,
  interactive = false,
  onChange,
  className,
}) => {
  const handleStarClick = (starRating: number) => {
    if (interactive && onChange) {
      onChange(starRating)
    }
  }

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex items-center">
        {Array.from({ length: maxRating }, (_, index) => {
          const starRating = index + 1
          const isFilled = starRating <= rating
          const isHalfFilled = starRating - 0.5 <= rating && starRating > rating

          return (
            <button
              key={index}
              type="button"
              disabled={!interactive}
              onClick={() => handleStarClick(starRating)}
              className={cn(
                'relative transition-colors',
                interactive && 'hover:scale-110 cursor-pointer',
                !interactive && 'cursor-default'
              )}
            >
              <Star
                className={cn(
                  sizeMappings[size],
                  'transition-all duration-150',
                  isFilled
                    ? 'fill-yellow-400 text-yellow-400'
                    : isHalfFilled
                    ? 'fill-yellow-400/50 text-yellow-400'
                    : 'fill-transparent text-gray-300'
                )}
              />
            </button>
          )
        })}
      </div>

      {showNumber && (
        <div className={cn('flex items-center gap-1', textSizeMappings[size])}>
          <span className="font-medium text-gray-900">
            {rating.toFixed(1)}
          </span>
          {reviewCount !== undefined && (
            <span className="text-gray-600">
              ({reviewCount} {reviewCount === 1 ? 'avaliação' : 'avaliações'})
            </span>
          )}
        </div>
      )}
    </div>
  )
}