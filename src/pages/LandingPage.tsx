import React from 'react'
import { ChevronDown, MapPin, Star, ArrowRight, Shield, Award, Heart, Calendar } from 'lucide-react'
import { Button, Card, CardContent, Avatar } from '../components/ui'
import { ExperienceCard, Navigation } from '../components/common'
import type { Experience } from '../types'

// Mock data for demonstration
const mockExperiences: Experience[] = [
  {
    id: '1',
    title: 'Trilha no Pico da Bandeira',
    description: 'Uma experiência única no ponto mais alto do Espírito Santo, com vista panorâmica da Serra do Caparaó.',
    shortDescription: 'Aventura no ponto mais alto do ES com vista panorâmica incrível.',
    category: { id: '1', name: 'Aventura', slug: 'aventura' },
    location: { id: '1', city: 'Iúna', state: 'ES' },
    price: { amount: 180, currency: 'BRL', per: 'person' },
    duration: '8 horas',
    difficulty: 'Difícil',
    rating: 4.8,
    reviewCount: 127,
    images: ['https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'],
    included: ['Guia especializado', 'Seguro de acidentes', 'Kit primeiros socorros'],
    whatToBring: ['Roupa confortável', 'Tênis de trilha', 'Protetor solar'],
    provider: {
      id: '1',
      name: 'Carlos Adventure',
      rating: 4.9,
      experienceCount: 15,
      yearsExperience: 8,
      description: 'Guia especializado em montanhismo',
      verified: true,
      contact: { whatsapp: '27999999999' }
    },
    availability: [],
    maxParticipants: 8,
    cancellationPolicy: 'Cancelamento gratuito até 48h antes',
    tags: ['montanha', 'trilha', 'aventura']
  },
  {
    id: '2',
    title: 'Mergulho em Guarapari',
    description: 'Explore os recifes de coral e a vida marinha diversificada da costa capixaba.',
    shortDescription: 'Mergulho nos recifes de coral com vida marinha exuberante.',
    category: { id: '2', name: 'Aquático', slug: 'aquatico' },
    location: { id: '2', city: 'Guarapari', state: 'ES' },
    price: { amount: 250, currency: 'BRL', per: 'person' },
    duration: '4 horas',
    difficulty: 'Moderado',
    rating: 4.7,
    reviewCount: 89,
    images: ['https://images.unsplash.com/photo-1583212292454-1fe6229603b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80'],
    included: ['Equipamentos completos', 'Instrutor certificado', 'Lanche'],
    whatToBring: ['Protetor solar', 'Toalha', 'Roupa de banho'],
    provider: {
      id: '2',
      name: 'Mar Azul Diving',
      rating: 4.8,
      experienceCount: 23,
      yearsExperience: 12,
      description: 'Escola de mergulho certificada',
      verified: true,
      contact: { whatsapp: '27888888888' }
    },
    availability: [],
    maxParticipants: 6,
    cancellationPolicy: 'Cancelamento gratuito até 24h antes',
    tags: ['mergulho', 'mar', 'natureza']
  },
  {
    id: '3',
    title: 'Turismo Rural em Domingos Martins',
    description: 'Conheça a cultura alemã no coração das montanhas capixabas.',
    shortDescription: 'Imersão na cultura alemã com gastronomia e tradições autênticas.',
    category: { id: '3', name: 'Cultural', slug: 'cultural' },
    location: { id: '3', city: 'Domingos Martins', state: 'ES' },
    price: { amount: 120, currency: 'BRL', per: 'person' },
    duration: '6 horas',
    difficulty: 'Fácil',
    rating: 4.9,
    reviewCount: 156,
    images: ['https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2006&q=80'],
    included: ['Almoço típico', 'Visita guiada', 'Degustação de produtos locais'],
    whatToBring: ['Roupa confortável', 'Câmera fotográfica'],
    provider: {
      id: '3',
      name: 'Família Schmidt',
      rating: 5.0,
      experienceCount: 8,
      yearsExperience: 25,
      description: 'Família tradicional alemã',
      verified: true,
      contact: { whatsapp: '27777777777' }
    },
    availability: [],
    maxParticipants: 12,
    cancellationPolicy: 'Cancelamento gratuito até 24h antes',
    tags: ['cultural', 'gastronomia', 'rural']
  }
]

const testimonials = [
  {
    id: 1,
    name: 'Maria Silva',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    location: 'São Paulo, SP',
    rating: 5,
    text: 'Uma experiência incrível! O Carlos foi um guia excepcional e a vista do Pico da Bandeira é de tirar o fôlego. Recomendo muito!'
  },
  {
    id: 2,
    name: 'João Santos',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    location: 'Rio de Janeiro, RJ',
    rating: 5,
    text: 'O mergulho em Guarapari superou todas as expectativas. A vida marinha é rica e os instrutores muito profissionais.'
  },
  {
    id: 3,
    name: 'Ana Costa',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    location: 'Belo Horizonte, MG',
    rating: 5,
    text: 'A experiência rural em Domingos Martins foi encantadora. A família Schmidt nos recebeu com muito carinho e a comida estava deliciosa!'
  }
]

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Paisagem do Espírito Santo"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/50" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="font-display text-5xl lg:text-7xl font-bold mb-6 leading-tight">
            Descubra o Espírito Santo
            <span className="block text-secondary-400">Autêntico</span>
          </h1>
          <p className="text-xl lg:text-2xl mb-8 font-light max-w-3xl mx-auto leading-relaxed">
            Experiências únicas e autênticas com anfitriões locais apaixonados pela nossa terra.
            Viva momentos inesquecíveis no coração do Espírito Santo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="xl" className="bg-primary-500 hover:bg-primary-600">
              Explore Experiências
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="xl" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
              Como Funciona
            </Button>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-6 w-6 text-white" />
        </div>
      </section>

      {/* Featured Experiences */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Experiências em Destaque
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descobridas por nossa equipe de curadores, cada experiência é cuidadosamente selecionada
              para garantir momentos autênticos e memoráveis.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {mockExperiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                variant="default"
              />
            ))}
          </div>
          
          <div className="text-center">
            <Button size="lg" variant="outline">
              Ver Todas as Experiências
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Como Funciona
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Três passos simples para viver experiências autênticas no Espírito Santo
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                1. Descubra
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Explore nossa seleção curada de experiências autênticas, 
                cada uma oferecida por anfitriões locais apaixonados.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                2. Reserve
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Escolha a data perfeita e reserve com facilidade. 
                Pagamento seguro e cancelamento flexível.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                3. Viva
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Desfrute de momentos únicos e autênticos que conectam 
                você com a verdadeira essência do Espírito Santo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Por que Escolher a Auaura?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Compromisso com a qualidade, segurança e autenticidade em cada experiência
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card variant="elevated" className="text-center p-8">
              <Shield className="h-12 w-12 text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Segurança Garantida
              </h3>
              <p className="text-gray-600">
                Todos os anfitriões são verificados e as experiências incluem seguro completo.
              </p>
            </Card>
            
            <Card variant="elevated" className="text-center p-8">
              <Award className="h-12 w-12 text-secondary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Qualidade Curada
              </h3>
              <p className="text-gray-600">
                Cada experiência é cuidadosamente avaliada por nossa equipe de especialistas.
              </p>
            </Card>
            
            <Card variant="elevated" className="text-center p-8">
              <Heart className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Momentos Autênticos
              </h3>
              <p className="text-gray-600">
                Conexões reais com a cultura local através de anfitriões apaixonados.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Histórias de Nossos Viajantes
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubra o que nossos hóspedes têm a dizer sobre suas experiências autênticas
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} variant="elevated" className="p-6">
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    <Avatar
                      src={testimonial.avatar}
                      fallback={testimonial.name}
                      size="md"
                      className="mr-4"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                    </div>
                  </div>
                  <div className="flex mb-3">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container text-center">
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-6">
            Pronto para Sua Próxima Aventura?
          </h2>
          <p className="text-xl lg:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            Junte-se a milhares de viajantes que já descobriram o verdadeiro Espírito Santo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="xl" className="bg-white text-primary-600 hover:bg-gray-100">
              Explorar Experiências
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="xl" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-600">
              Torne-se um Anfitrião
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">A</span>
                </div>
                <span className="font-display text-2xl font-bold">Auaura</span>
              </div>
              <p className="text-gray-400 mb-4">
                Experiências autênticas no coração do Espírito Santo
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Experiências</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Aventura</a></li>
                <li><a href="#" className="hover:text-white">Cultural</a></li>
                <li><a href="#" className="hover:text-white">Gastronômico</a></li>
                <li><a href="#" className="hover:text-white">Natureza</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Suporte</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-white">Como Funciona</a></li>
                <li><a href="#" className="hover:text-white">Cancelamentos</a></li>
                <li><a href="#" className="hover:text-white">Contato</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Carreiras</a></li>
                <li><a href="#" className="hover:text-white">Imprensa</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Auaura. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}