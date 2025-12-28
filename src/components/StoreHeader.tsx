import { Link, useNavigate } from 'react-router-dom'
import { Search, User, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CartSheet } from './CartSheet'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useStore } from '@/context/StoreContext'

export function StoreHeader() {
  const { toggleAdminMode, isAdmin } = useStore()
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 w-full glassmorphism">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <div className="flex flex-col gap-4 mt-8">
              <Link to="/" className="text-lg font-medium">
                Início
              </Link>
              <Link to="#" className="text-lg font-medium">
                Categorias
              </Link>
              <Link to="#" className="text-lg font-medium">
                Sobre Nós
              </Link>
              <Link to="/admin" className="text-lg font-medium text-primary">
                Área Admin
              </Link>
            </div>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <h1 className="text-2xl font-display font-bold text-primary">
            Fios & Pontos
          </h1>
        </Link>

        {/* Desktop Nav & Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar produtos..."
            className="pl-9 bg-muted/50 focus:bg-background transition-colors"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <CartSheet />

          <Button variant="ghost" size="icon" title="Perfil do Usuário">
            <User className="h-6 w-6 text-foreground" />
          </Button>

          <Button
            variant={isAdmin ? 'default' : 'outline'}
            size="sm"
            className="hidden md:flex ml-2"
            onClick={() => {
              toggleAdminMode()
              navigate('/admin')
            }}
          >
            {isAdmin ? 'Admin On' : 'Admin'}
          </Button>
        </div>
      </div>
    </header>
  )
}
