import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  Minus,
  Plus,
  ShoppingCart,
  Heart,
  Share2,
  ArrowLeft,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ShippingCalculator } from '@/components/ShippingCalculator'
import { useStore } from '@/context/StoreContext'
import { Skeleton } from '@/components/ui/skeleton'

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const { products, addToCart } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)

  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="container mx-auto py-20 px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Produto não encontrado</h2>
        <Button asChild>
          <Link to="/">Voltar para a loja</Link>
        </Button>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
  }

  // Mock thumbnails based on main image
  const images = [
    product.image,
    `${product.image}&dpr=2`,
    `${product.image}&color=gray`,
  ]

  const currentPrice = product.discountPrice || product.price

  return (
    <div className="container mx-auto py-8 px-4 animate-fade-in">
      <div className="mb-6">
        <Link
          to="/"
          className="text-muted-foreground hover:text-primary flex items-center gap-2 text-sm"
        >
          <ArrowLeft className="h-4 w-4" /> Voltar para a loja
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-muted rounded-xl overflow-hidden shadow-sm">
            <img
              src={images[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`relative h-20 w-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-primary ring-2 ring-primary/20' : 'border-transparent hover:border-muted-foreground'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {product.isHandmade && (
                <Badge variant="secondary">Feito à Mão</Badge>
              )}
              <span className="text-xs text-muted-foreground">
                SKU: {product.id.toUpperCase()}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
              {product.name}
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="bg-secondary/20 p-6 rounded-lg space-y-4">
            <div className="flex items-baseline gap-3">
              {product.discountPrice ? (
                <>
                  <span className="text-3xl font-bold text-destructive">
                    {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    }).format(product.discountPrice)}
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    }).format(product.price)}
                  </span>
                </>
              ) : (
                <span className="text-3xl font-bold">
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  }).format(product.price)}
                </span>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              Em até 12x de{' '}
              {new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              }).format(currentPrice / 12)}{' '}
              no cartão
            </p>

            <Separator className="bg-border/50" />

            <div className="flex items-center gap-4">
              <div className="flex items-center border border-input rounded-md bg-background">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  disabled={quantity >= product.stock}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="text-sm text-muted-foreground">
                {product.stock} disponíveis
              </div>
            </div>

            <Button
              size="lg"
              className="w-full text-lg"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {product.stock > 0 ? 'Adicionar ao Carrinho' : 'Esgotado'}
            </Button>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                <Heart className="mr-2 h-4 w-4" /> Lista de Desejos
              </Button>
              <Button variant="outline" className="flex-1">
                <Share2 className="mr-2 h-4 w-4" /> Compartilhar
              </Button>
            </div>
          </div>

          <ShippingCalculator product={product} />
        </div>
      </div>

      {/* Mobile Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t md:hidden z-40 flex items-center justify-between shadow-lg">
        <div>
          <p className="text-sm text-muted-foreground">Total</p>
          <p className="font-bold text-lg">
            {new Intl.NumberFormat('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            }).format(currentPrice * quantity)}
          </p>
        </div>
        <Button onClick={handleAddToCart} disabled={product.stock === 0}>
          Adicionar
        </Button>
      </div>
    </div>
  )
}
