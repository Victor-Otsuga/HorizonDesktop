"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Zap, TrendingUp, Heart } from "lucide-react"

const impactMetrics = [
  {
    title: "Economia Acumulada",
    value: "R$ 184.000",
    icon: Zap,
    description: "economizados com benefícios",
    color: "text-yellow-600",
  },
  {
    title: "Recomendações Geradas",
    value: "3.240",
    icon: TrendingUp,
    description: "oficinas indicadas pela Hori",
    color: "text-emerald-600",
  },
  {
    title: "Satisfação Geral",
    value: "4.8 / 5",
    icon: Heart,
    description: "índice de satisfação da rede",
    color: "text-rose-600",
  },
]

export function ImpactSection() {
  return (
    <div>
      <h2 className="text-xl font-semibold text-text mb-4">Impacto e Valor Gerado</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {impactMetrics.map((metric) => (
          <Card key={metric.title} className="border-border hover:shadow-lg transition">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-secondary">{metric.title}</CardTitle>
                <div className={`p-2 rounded-lg ${metric.color} bg-opacity-10`}>
                  <metric.icon className={`w-4 h-4 ${metric.color}`} />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
              <p className="text-xs text-secondary">{metric.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
