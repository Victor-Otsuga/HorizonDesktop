"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { useState } from "react"

export default function AnalisesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const monthlyData = [
    { month: "Jan", appointments: 4200, parts: 2400, revenue: 8900 },
    { month: "Fev", appointments: 4800, parts: 2210, revenue: 9200 },
    { month: "Mar", appointments: 5200, parts: 2290, revenue: 9800 },
    { month: "Abr", appointments: 5800, parts: 2000, revenue: 10500 },
    { month: "Mai", appointments: 6200, parts: 2181, revenue: 11200 },
    { month: "Jun", appointments: 6800, parts: 2500, revenue: 12100 },
  ]

  const categoryData = [
    { name: "Manutenção", value: 45, fill: "#980e13" },
    { name: "Reparos", value: 30, fill: "#c41e3a" },
    { name: "Restauração", value: 15, fill: "#d63447" },
    { name: "Outros", value: 10, fill: "#f05545" },
  ]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-auto">
          <div className="p-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Análises</h1>
              <p className="text-muted-foreground">Relatórios e insights do desempenho da rede</p>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Agendamentos</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">28.400</p>
                  <p className="text-xs text-green-600">+15% vs período anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">R$ 71.900</p>
                  <p className="text-xs text-green-600">+18% vs período anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">68%</p>
                  <p className="text-xs text-green-600">+5% vs período anterior</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Tendência Mensal</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="appointments" stroke="#980e13" name="Agendamentos" />
                      <Line type="monotone" dataKey="revenue" stroke="#c41e3a" name="Receita" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Categorias de Serviço</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name} ${value}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Comparativo Trimestral</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="appointments" fill="#980e13" name="Agendamentos" />
                      <Bar dataKey="parts" fill="#a9a9a9" name="Peças Vendidas" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
