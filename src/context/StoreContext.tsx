import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react'
import { toast } from '@/hooks/use-toast'

export type Product = {
  id: string
  name: string
  description: string
  price: number
  discountPrice?: number
  image: string
  category: string
  stock: number
  isHandmade: boolean
  weight: number // in kg
  width: number // in cm
  height: number // in cm
  length: number // in cm
  createdAt: string
}

export type CartItem = Product & {
  quantity: number
}

interface StoreContextType {
  products: Product[]
  cart: CartItem[]
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  deleteProduct: (id: string) => void
  isAdmin: boolean
  toggleAdminMode: () => void
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

// Mock Data
const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Tapete de Crochê Redondo Mandala',
    description:
      'Tapete artesanal feito com barbante 100% algodão, design mandala exclusivo para sala de estar.',
    price: 189.9,
    image: 'https://img.usecurling.com/p/500/500?q=crochet%20rug%20mandala',
    category: 'Decoração',
    stock: 5,
    isHandmade: true,
    weight: 2.5,
    width: 120,
    height: 2,
    length: 120,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Amigurumi Ursinho Dorminhoco',
    description:
      'Ursinho de crochê feito com fio amigurumi macio, enchimento antialérgico, ideal para bebês.',
    price: 89.9,
    discountPrice: 69.9, // Lightning Deal
    image: 'https://img.usecurling.com/p/500/500?q=amigurumi%20bear',
    category: 'Brinquedos',
    stock: 12,
    isHandmade: true,
    weight: 0.3,
    width: 15,
    height: 25,
    length: 10,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Bolsa de Praia Boho Chic',
    description:
      'Bolsa espaçosa estilo boho, alças reforçadas e forro interno. Perfeita para o verão.',
    price: 149.9,
    image: 'https://img.usecurling.com/p/500/500?q=crochet%20beach%20bag',
    category: 'Acessórios',
    stock: 8,
    isHandmade: true,
    weight: 0.8,
    width: 40,
    height: 35,
    length: 10,
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Jogo Americano Floral (4 Peças)',
    description:
      'Conjunto de 4 lugares americanos em formato de flor, protege sua mesa com elegância.',
    price: 120.0,
    image: 'https://img.usecurling.com/p/500/500?q=crochet%20placemat',
    category: 'Cozinha',
    stock: 20,
    isHandmade: true,
    weight: 1.0,
    width: 35,
    height: 1,
    length: 35,
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Manta para Sofá Gigante',
    description:
      'Manta super aconchegante em maxi crochê, aquece e decora seu ambiente.',
    price: 299.0,
    discountPrice: 249.0,
    image: 'https://img.usecurling.com/p/500/500?q=chunky%20knit%20blanket',
    category: 'Decoração',
    stock: 3,
    isHandmade: true,
    weight: 3.5,
    width: 150,
    height: 5,
    length: 180,
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    name: 'Cesto Organizador Raposa',
    description:
      'Cesto divertido para brinquedos ou roupas sujas, tema de raposa.',
    price: 79.9,
    image: 'https://img.usecurling.com/p/500/500?q=crochet%20fox%20basket',
    category: 'Organização',
    stock: 15,
    isHandmade: true,
    weight: 1.2,
    width: 40,
    height: 50,
    length: 40,
    createdAt: new Date().toISOString(),
  },
  {
    id: '7',
    name: 'Top Cropped Festival',
    description:
      'Top de crochê estilo festival, colorido e ajustável nas costas.',
    price: 59.9,
    image: 'https://img.usecurling.com/p/500/500?q=crochet%20crop%20top',
    category: 'Moda',
    stock: 10,
    isHandmade: true,
    weight: 0.2,
    width: 20,
    height: 25,
    length: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: '8',
    name: 'Kit Sousplat Azul Marinho',
    description:
      'Kit com 6 sousplats na cor azul marinho, fio náutico resistente.',
    price: 180.0,
    discountPrice: 150.0,
    image: 'https://img.usecurling.com/p/500/500?q=crochet%20sousplat%20blue',
    category: 'Cozinha',
    stock: 6,
    isHandmade: true,
    weight: 1.5,
    width: 38,
    height: 2,
    length: 38,
    createdAt: new Date().toISOString(),
  },
]

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS)
  const [cart, setCart] = useState<CartItem[]>([])
  const [isAdmin, setIsAdmin] = useState(false)

  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  // Save cart to local storage on change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product: Product, quantity: number = 1) => {
    if (quantity > product.stock) {
      toast({
        title: 'Estoque insuficiente',
        description: `Apenas ${product.stock} unidades disponíveis.`,
        variant: 'destructive',
      })
      return
    }

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        if (existing.quantity + quantity > product.stock) {
          toast({
            title: 'Limite de estoque atingido',
            description: 'Você já tem o máximo disponível no carrinho.',
            variant: 'destructive',
          })
          return prev
        }
        toast({
          title: 'Carrinho atualizado',
          description: `${quantity}x ${product.name} adicionado!`,
        })
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }
      toast({
        title: 'Produto adicionado',
        description: `${product.name} foi para o carrinho.`,
      })
      return [...prev, { ...product, quantity }]
    })
  }

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId))
    toast({
      title: 'Item removido',
      description: 'O item foi removido do seu carrinho.',
    })
  }

  const updateQuantity = (productId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, quantity) }
          : item,
      ),
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const addProduct = (newProductData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...newProductData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    }
    setProducts((prev) => [newProduct, ...prev])
    toast({
      title: 'Produto criado',
      description: `${newProduct.name} foi adicionado ao catálogo.`,
    })
  }

  const updateProduct = (id: string, productUpdates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...productUpdates } : p)),
    )
    toast({
      title: 'Produto atualizado',
      description: 'As alterações foram salvas com sucesso.',
    })
  }

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
    toast({
      title: 'Produto removido',
      description: 'O produto foi excluído permanentemente.',
    })
  }

  const toggleAdminMode = () => setIsAdmin(!isAdmin)

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        addProduct,
        updateProduct,
        deleteProduct,
        isAdmin,
        toggleAdminMode,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}
