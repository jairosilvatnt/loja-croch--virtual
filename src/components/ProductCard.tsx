import { Link } from 'react-router-dom'
import { Eye, ShoppingCart } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Product, useStore } from '@/context/StoreContext'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useStore()
  const hasDiscount = !!product.discountPrice

  return (
    <Card className="group overflow-hidden border-none shadow-subtle hover:shadow-elevation transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-muted">
        {hasDiscount && (
          <Badge className="absolute top-2 left-2 z-10 bg-accent text-accent-foreground hover:bg-accent/90">
            Oferta
          </Badge>
        )}
        {product.isHandmade && (
          <Badge
            variant="secondary"
            className="absolute top-2 right-2 z-10 opacity-90"
          >
            Feito à mão
          </Badge>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <Button
            size="icon"
            variant="secondary"
            className="rounded-full"
            asChild
          >
            <Link to={`/product/${product.id}`}>
              <Eye className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="icon"
            className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <CardContent className="pt-4 px-4 pb-2">
        <h3 className="font-display font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="text-sm text-muted-foreground mb-2">{product.category}</p>
        <div className="flex items-center gap-2">
          {hasDiscount ? (
            <>
              <span className="font-bold text-lg text-destructive">
                {new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                }).format(product.discountPrice!)}
              </span>
              <span className="text-sm text-muted-foreground line-through decoration-destructive/50">
                {new Intl.NumberFormat('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                }).format(product.price)}
              </span>
            </>
          ) : (
            <span className="font-bold text-lg">
              {new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              }).format(product.price)}
            </span>
          )}
        </div>
      </CardContent>
      <CardFooter className="px-4 pb-4">
        <p className="text-xs text-muted-foreground">
          {product.stock > 0
            ? `${product.stock} unidades disponíveis`
            : 'Esgotado'}
        </p>
      </CardFooter>
    </Card>
  )
}
