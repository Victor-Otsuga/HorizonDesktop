"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy } from "lucide-react"

const levels = [
  {
    name: "Prata",
    mechanics: "620",
    nextLevel: 62,
    benefits: ["Suporte Técnico", "Capacitação Especializada"],
  },
  {
    name: "Ouro",
    mechanics: "980",
    nextLevel: 38,
    benefits: ["Camapanhas Promocionais", "Mentoria Individual"],
  },
  {
    name: "Diamante",
    mechanics: "400",
    nextLevel: 100,
    benefits: ["Networking Estratégico", "Destaque na Plataforma"],
  },
]

export function LevelsProgram() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-semibold text-foreground">Programa de Níveis</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {levels.map((level) => (
          <Card key={level.name} className="border-border hover:shadow-lg transition">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">{level.name}</CardTitle>
              <p className="text-2xl font-bold text-primary mt-2">{level.mechanics}</p>
              <p className="text-xs text-muted-foreground">mecânicos neste nível</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-2">Próximo nível: {level.nextLevel}%</p>
                <div className="w-full bg-border rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${level.nextLevel}%` }}
                  />
                </div>
              </div>
              <div className="space-y-1">
                {level.benefits.map((benefit, i) => (
                  <p key={i} className="text-xs text-foreground">
                    ✓ {benefit}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
