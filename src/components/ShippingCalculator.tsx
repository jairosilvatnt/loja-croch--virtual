import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Truck } from 'lucide-react'
import { Product } from '@/context/StoreContext'

interface ShippingCalculatorProps {
  product: Product
}

export function ShippingCalculator({ product }: ShippingCalculatorProps) {
  const [cep, setCep] = useState('')
  const [loading, setLoading] = useState(false)
  const [rates, setRates] = useState<
    { service: string; price: number; days: number }[] | null
  >(null)

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault()
    if (cep.length !== 8) {
      return // Simple validation
    }
    setLoading(true)
    setRates(null)

    // Simulate API delay
    setTimeout(() => {
      const regionDigit = parseInt(cep.charAt(0))

      // Simulation Logic
      // Base cost + (Weight * Rate) + (MaxDimension * Rate) + (Region Distance Factor)
      const basePAC = 15
      const baseSEDEX = 25

      const weightCost = product.weight * 2 // R$2 per kg
      const dimCost =
        Math.max(product.width, product.height, product.length) * 0.1 // R$0.10 per cm of max side

      // Region factor: further from region 0/1 means more expensive
      const distanceFactor = Math.abs(regionDigit - 1) * 3

      const pricePAC = basePAC + weightCost + dimCost + distanceFactor
      const priceSEDEX = baseSEDEX + weightCost + dimCost + distanceFactor * 1.5

      const daysPAC = 5 + distanceFactor
      const daysSEDEX = 2 + Math.floor(distanceFactor / 2)

      setRates([
        {
          service: 'PAC',
          price: parseFloat(pricePAC.toFixed(2)),
          days: Math.ceil(daysPAC),
        },
        {
          service: 'SEDEX',
          price: parseFloat(priceSEDEX.toFixed(2)),
          days: Math.ceil(daysSEDEX),
        },
      ])
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
      <div className="flex items-center gap-2 mb-2">
        <Truck className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-lg">Cálculo de Frete</h3>
      </div>

      <form onSubmit={handleCalculate} className="flex gap-2 items-end">
        <div className="grid w-full max-w-sm items-center gap-1.5">
          <Label htmlFor="cep">CEP</Label>
          <Input
            type="text"
            id="cep"
            placeholder="00000-000"
            value={cep}
            onChange={(e) =>
              setCep(e.target.value.replace(/\D/g, '').slice(0, 8))
            }
            className="bg-background"
          />
        </div>
        <Button type="submit" disabled={loading || cep.length < 8}>
          {loading ? 'Calculando...' : 'Calcular'}
        </Button>
      </form>

      {rates && (
        <div className="animate-fade-in-up">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Serviço</TableHead>
                <TableHead>Prazo</TableHead>
                <TableHead className="text-right">Valor</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rates.map((rate) => (
                <TableRow key={rate.service}>
                  <TableCell className="font-medium">{rate.service}</TableCell>
                  <TableCell>{rate.days} dias úteis</TableCell>
                  <TableCell className="text-right">
                    {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    }).format(rate.price)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
