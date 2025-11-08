"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, UserPlus, Users2 } from "lucide-react"
import { useState } from "react"

const engagementData = [
  {
    label: "Recorrência Mensal",
    value: "68%",
    icon: TrendingUp,
    change: "+3% vs mês anterior",
  },
  {
    label: "Novos Cadastros (30 dias)",
    value: "+284",
    icon: UserPlus,
    change: "usuários e oficinas",
  },
  {
    label: "Evolução de Mecânicos",
    value: "+12.5%",
    icon: Users2,
    change: "crescimento da base",
  },
]

export function EngagementStats() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div>
      <h2 className="text-xl font-semibold text-text mb-4">Engajamento e Recorrência</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {engagementData.map((item, index) => (
          <Card
            key={index}
            className="border-border hover:shadow-lg transition cursor-pointer"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-secondary font-medium">{item.label}</p>
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-text">{item.value}</p>
                <p className="text-xs text-secondary">{item.change}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
