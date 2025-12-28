import { Facebook, Instagram, Twitter, CreditCard } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="font-display text-xl font-bold text-foreground">
              Fios & Pontos
            </h3>
            <p className="text-sm leading-relaxed">
              Trazendo o aconchego do trabalho manual para sua casa. Peças
              únicas feitas com amor e dedicação.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Coleções
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Políticas</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Frete e Entrega
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Trocas e Devoluções
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Privacidade
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Redes Sociais</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
            <h4 className="font-semibold text-foreground mt-4">Pagamento</h4>
            <div className="flex space-x-2">
              <CreditCard className="h-6 w-6" />
              <span className="text-sm font-medium">PIX, Boleto, Cartão</span>
            </div>
          </div>
        </div>

        <div className="border-t border-muted-foreground/20 pt-6 text-center text-sm">
          <p>
            &copy; {new Date().getFullYear()} Fios & Pontos. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
