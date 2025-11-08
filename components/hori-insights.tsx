"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, TrendingUp, AlertCircle, Lightbulb } from "lucide-react"

const insights = [
  {
    title: "Crescimento Acelerado",
    description: "Mecânicos no nível Diamante cresceram 23% este mês. Recomende novos programas de fidelização.",
    icon: TrendingUp,
    priority: "high",
  },
  {
    title: "Oportunidade de Retenção",
    description: "45 clientes inativos nos últimos 30 dias. Considere campanhas de re-engajamento.",
    icon: AlertCircle,
    priority: "medium",
  },
  {
    title: "Padrão de Comportamento",
    description: "Picos de agendamentos ocorrem às terças e quintas. Otimize a alocação de recursos.",
    icon: Lightbulb,
    priority: "low",
  },
]

export function HoriInsights() {
  return (
    <div className="bg-gradient-to-r from-primary/10 to-primary/5 dark:from-primary/5 dark:to-primary/10 dark:bg-gradient-to-r rounded-lg p-6 border border-primary/20 dark:border-primary/30">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-6 h-6 text-primary" />
        <h2 className="text-xl font-semibold text-text">Insights com Hori</h2>
      </div>

      <p className="text-sm text-secondary mb-6">
        Com a Hori, nossa inteligência artificial, você tem uma visão completa do desempenho da Rede Âncora — de
        cadastros a atendimentos — com análises inteligentes e sugestões de melhoria em tempo real.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {insights.map((insight, index) => (
          <Card
            key={index}
            className="border-border bg-card dark:bg-[#0f1419] hover:shadow-lg transition dark:border-[#1f2937]"
          >
            <CardContent className="pt-6">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-text text-sm">{insight.title}</h3>
                  <insight.icon className="w-4 h-4 text-primary flex-shrink-0" />
                </div>
                <p className="text-xs text-secondary leading-relaxed">{insight.description}</p>
                <div className="pt-2">
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      insight.priority === "high"
                        ? "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-200"
                        : insight.priority === "medium"
                          ? "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-200"
                          : "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-200"
                    }`}
                  >
                    {insight.priority === "high" ? "Alta" : insight.priority === "medium" ? "Média" : "Baixa"}{" "}
                    prioridade
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
