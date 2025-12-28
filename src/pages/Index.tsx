import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Progress } from '@/components/ui/progress'
import { ProductCard } from '@/components/ProductCard'
import { useStore } from '@/context/StoreContext'

export default function Index() {
  const { products } = useStore()

  // Logic to separate products
  const bestSellers = products.slice(0, 5)
  const deals = products.filter((p) => !!p.discountPrice)
  const regularProducts = products.filter((p) => !p.discountPrice)

  // Timer Hook Logic inline
  const [timeLeft, setTimeLeft] = useState<string>('02:45:12')

  useEffect(() => {
    // Just a visual countdown mock
    const timer = setInterval(() => {
      const date = new Date()
      // Mocking counting down to end of day
      const hours = 23 - date.getHours()
      const minutes = 59 - date.getMinutes()
      const seconds = 59 - date.getSeconds()
      setTimeLeft(
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`,
      )
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[600px] w-full flex items-center justify-center overflow-hidden bg-primary/5">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://img.usecurling.com/p/1600/900?q=knitting%20textures%20yarn"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container relative z-10 px-4 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary tracking-tight animate-fade-in-down">
            Arte em Cada Ponto
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto animate-fade-in-up">
            Descubra nossa coleção exclusiva de peças de crochê feitas à mão com
            amor e dedicação.
          </p>
          <div className="pt-4 animate-fade-in-up">
            <Button
              size="lg"
              className="rounded-full px-8 text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Ver Coleção Completa <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Best Sellers Carousel */}
      <section className="container px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-display font-bold">Mais Vendidos</h2>
          <Link
            to="#"
            className="text-primary hover:underline flex items-center"
          >
            Ver todos <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        <Carousel opts={{ align: 'start', loop: true }} className="w-full">
          <CarouselContent className="-ml-4">
            {bestSellers.map((product) => (
              <CarouselItem
                key={product.id}
                className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <ProductCard product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </section>

      {/* Lightning Deals Section */}
      {deals.length > 0 && (
        <section className="bg-gradient-to-r from-accent/10 to-primary/5 py-16">
          <div className="container px-4">
            <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-accent text-accent-foreground p-3 rounded-full">
                  <Clock className="h-6 w-6 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-bold text-accent-foreground dark:text-accent">
                    Ofertas Relâmpago
                  </h2>
                  <p className="text-muted-foreground">
                    Aproveite descontos exclusivos por tempo limitado.
                  </p>
                </div>
              </div>
              <div className="text-4xl font-mono font-bold text-destructive tracking-widest bg-background px-4 py-2 rounded-lg border shadow-sm">
                {timeLeft}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {deals.map((product) => (
                <div
                  key={product.id}
                  className="bg-card rounded-lg border shadow-sm p-4 relative flex flex-col"
                >
                  <div className="absolute -top-3 -right-3 bg-destructive text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10 animate-bounce-subtle">
                    -
                    {Math.round(
                      ((product.price - product.discountPrice!) /
                        product.price) *
                        100,
                    )}
                    % OFF
                  </div>
                  <div className="aspect-square bg-muted rounded-md mb-4 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                  <div className="flex items-end gap-2 mb-3">
                    <span className="text-2xl font-bold text-destructive">
                      {new Intl.NumberFormat('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      }).format(product.discountPrice!)}
                    </span>
                    <span className="text-sm text-muted-foreground line-through mb-1">
                      {new Intl.NumberFormat('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      }).format(product.price)}
                    </span>
                  </div>
                  <div className="mt-auto space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>
                        Vendidos: {Math.floor(Math.random() * 50) + 10}
                      </span>
                      <span>Restam: {product.stock}</span>
                    </div>
                    <Progress value={Math.random() * 100} className="h-2" />
                    <Button className="w-full mt-2" asChild>
                      <Link to={`/product/${product.id}`}>
                        Aproveitar Oferta
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Grid */}
      <section className="container px-4">
        <h2 className="text-3xl font-display font-bold mb-8">Nossa Coleção</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg">
            Carregar Mais Produtos
          </Button>
        </div>
      </section>
    </div>
  )
}
