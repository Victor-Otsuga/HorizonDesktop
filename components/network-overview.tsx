"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Building2, UserCheck } from "lucide-react"

const stats = [
  {
    title: "Mecânicos Cadastrados",
    value: "2.340",
    icon: UserCheck,
    change: "+12% este mês",
    description: "profissionais ativos em todo o Brasil",
  },
  {
    title: "Clientes Conectados",
    value: "18.200",
    icon: Users,
    change: "+8% este mês",
    description: "usuários na plataforma",
  },
  {
    title: "Oficinas Certificadas",
    value: "760",
    icon: Building2,
    change: "+5% este mês",
    description: "parceiras integradas à Âncora",
  },
]

export function NetworkOverview() {
  return (
    <div>
      <h2 className="text-xl font-semibold text-foreground mb-4">Resumo da Rede</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card
            key={stat.title}
            className="border-border dark:border-[#1f2937] hover:shadow-lg dark:hover:shadow-lg transition"
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-secondary dark:text-[#8b9ab0]">{stat.title}</CardTitle>
                <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
                  <stat.icon className="w-4 h-4 text-primary" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-primary font-medium">{stat.change}</p>
              </div>
              <p className="text-xs text-secondary dark:text-[#8b9ab0]">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
