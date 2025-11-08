"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Calendar, Package, Star } from "lucide-react"

const metrics = [
  {
    title: "Agendamentos Concluídos",
    value: "42.800",
    icon: Calendar,
    detail: "serviços via app",
    color: "text-blue-600",
  },
  {
    title: "Pedidos de Peças",
    value: "12.450",
    icon: Package,
    detail: "solicitações geradas",
    color: "text-emerald-600",
  },
  {
    title: "Atendimentos Finalizados",
    value: "38.920",
    icon: CheckCircle2,
    detail: "serviços com sucesso",
    color: "text-purple-600",
  },
  {
    title: "Avaliação Média",
    value: "4.8",
    icon: Star,
    detail: "de satisfação dos clientes",
    color: "text-amber-600",
    max: "/ 5.0",
  },
]

export function ActivityMetrics() {
  return (
    <div>
      <h2 className="text-xl font-semibold text-text mb-4">Atividade e Operações</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <Card key={metric.title} className="border-border hover:shadow-lg transition">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-secondary max-w-[120px]">{metric.title}</CardTitle>
                <div className={`p-2 rounded-lg ${metric.color} bg-opacity-10`}>
                  <metric.icon className={`w-4 h-4 ${metric.color}`} />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className={`text-2xl font-bold ${metric.color}`}>
                  {metric.value}
                  {metric.max && <span className="text-base text-secondary">{metric.max}</span>}
                </p>
              </div>
              <p className="text-xs text-secondary">{metric.detail}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
