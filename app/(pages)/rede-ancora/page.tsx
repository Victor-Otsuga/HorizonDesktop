"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, MapPin, Star, TrendingUp } from "lucide-react"
import { useState } from "react"

export default function RedeAncoraPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const mechanics = [
    { id: 1, name: "Auto Center Silva", city: "São Paulo, SP", rating: 4.8, reviews: 245 },
    { id: 2, name: "Mecânica Premium", city: "Rio de Janeiro, RJ", rating: 4.6, reviews: 189 },
    { id: 3, name: "Oficina do João", city: "Belo Horizonte, MG", rating: 4.9, reviews: 312 },
    { id: 4, name: "Serviços Automotivos XYZ", city: "Brasília, DF", rating: 4.5, reviews: 156 },
    { id: 5, name: "Mecânica Express", city: "Curitiba, PR", rating: 4.7, reviews: 278 },
    { id: 6, name: "Centro Automotivo Sul", city: "Porto Alegre, RS", rating: 4.4, reviews: 134 },
  ]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-auto">
          <div className="p-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Rede Âncora</h1>
              <p className="text-muted-foreground">Todas as mecânicas cadastradas na rede</p>
            </div>

            {/* Network Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Total de Mecânicas</CardTitle>
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">2.340</p>
                  <p className="text-xs text-muted-foreground">+12% este mês</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Cidades Atendidas</CardTitle>
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">847</p>
                  <p className="text-xs text-muted-foreground">em todo o Brasil</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Avaliação Média</CardTitle>
                    <Star className="w-5 h-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">4.7</p>
                  <p className="text-xs text-muted-foreground">de 5 estrelas</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">Crescimento Anual</CardTitle>
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">34%</p>
                  <p className="text-xs text-muted-foreground">em 2024</p>
                </CardContent>
              </Card>
            </div>

            {/* Mechanics Table */}
            <Card>
              <CardHeader>
                <CardTitle>Mecânicas Ativas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-border">
                      <tr>
                        <th className="text-left py-2 px-4 font-semibold">Nome</th>
                        <th className="text-left py-2 px-4 font-semibold">Localização</th>
                        <th className="text-left py-2 px-4 font-semibold">Avaliação</th>
                        <th className="text-left py-2 px-4 font-semibold">Avaliações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mechanics.map((mechanic) => (
                        <tr key={mechanic.id} className="border-b border-border hover:bg-muted/50 transition">
                          <td className="py-3 px-4 font-medium">{mechanic.name}</td>
                          <td className="py-3 px-4 text-muted-foreground">{mechanic.city}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">{mechanic.rating}</span>
                              <span className="text-yellow-500">★</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-muted-foreground">{mechanic.reviews}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
