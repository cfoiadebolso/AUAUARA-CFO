import React, { useState } from 'react'
import { Menu, X, Search, User, Heart, Calendar } from 'lucide-react'
import { Button, Avatar, Input } from '../ui'
import { cn } from '../../utils/cn'

interface NavigationProps {
  user?: {
    name: string
    avatar?: string
  } | null
  onLogin?: () => void
  onSignup?: () => void
  onLogout?: () => void
  className?: string
}

export const Navigation: React.FC<NavigationProps> = ({
  user,
  onLogin,
  onSignup,
  onLogout,
  className,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen)
  }

  const navItems = [
    { label: 'Experiências', href: '/experiences' },
    { label: 'Destinos', href: '/destinations' },
    { label: 'Como Funciona', href: '/how-it-works' },
    { label: 'Seja um Anfitrião', href: '/become-host' },
  ]

  return (
    <nav className={cn('bg-white shadow-sm sticky top-0 z-50', className)}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="font-display text-2xl font-bold text-gray-900">
                Auaura
              </span>
            </a>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Input
                placeholder="Busque experiências incríveis..."
                leftIcon={<Search className="h-4 w-4" />}
                className="w-full"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {/* Mobile Search */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
            >
              <Search className="h-5 w-5" />
            </Button>

            {user ? (
              <div className="relative">
                <button
                  onClick={toggleProfileMenu}
                  className="flex items-center space-x-2 hover:bg-gray-50 rounded-lg p-2 transition-colors"
                >
                  <Avatar
                    src={user.avatar}
                    fallback={user.name}
                    size="sm"
                  />
                  <span className="hidden sm:block font-medium text-gray-700">
                    {user.name.split(' ')[0]}
                  </span>
                </button>

                {/* Profile Dropdown */}
                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                    <a
                      href="/profile"
                      className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      <User className="h-4 w-4" />
                      Meu Perfil
                    </a>
                    <a
                      href="/bookings"
                      className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      <Calendar className="h-4 w-4" />
                      Minhas Reservas
                    </a>
                    <a
                      href="/favorites"
                      className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      <Heart className="h-4 w-4" />
                      Favoritos
                    </a>
                    <hr className="my-2" />
                    <button
                      onClick={onLogout}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50"
                    >
                      Sair
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onLogin}
                  className="hidden sm:inline-flex"
                >
                  Entrar
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={onSignup}
                >
                  Cadastrar
                </Button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="lg:hidden"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <div className="space-y-4">
              {/* Mobile Search */}
              <div className="px-2">
                <Input
                  placeholder="Busque experiências incríveis..."
                  leftIcon={<Search className="h-4 w-4" />}
                />
              </div>

              {/* Mobile Navigation */}
              <div className="space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="block px-2 py-2 text-gray-700 hover:text-primary-600 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              {/* Mobile Auth Buttons */}
              {!user && (
                <div className="flex flex-col space-y-2 px-2 pt-4 border-t border-gray-200">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onLogin}
                    fullWidth
                  >
                    Entrar
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={onSignup}
                    fullWidth
                  >
                    Cadastrar
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}