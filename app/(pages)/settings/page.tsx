"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"

export default function SettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-auto">
          <div className="p-8 space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
              <p className="text-muted-foreground">Gerenciar preferências do sistema</p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Em Desenvolvimento</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Página de configurações em desenvolvimento.</p>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
