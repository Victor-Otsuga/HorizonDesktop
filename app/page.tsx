"use client"

import { Header } from "@/components/header"
import { Sidebar } from "@/components/sidebar"
import { NetworkOverview } from "@/components/network-overview"
import { ActivityMetrics } from "@/components/activity-metrics"
import { EngagementStats } from "@/components/engagement-stats"
import { LevelsProgram } from "@/components/levels-program"
import { ImpactSection } from "@/components/impact-section"
import { HoriInsights } from "@/components/hori-insights"
import { useState } from "react"

export default function Page() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-auto">
          <div className="p-8 space-y-8">
            {/* Hero Section */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Dashboard Rede Âncora</h1>
              <p className="text-muted-foreground">Visão completa do desempenho do ecossistema automotivo</p>
            </div>

            {/* Network Overview */}
            <NetworkOverview />

            {/* Activity & Operations */}
            <ActivityMetrics />

            {/* Engagement & Recurrence */}
            <EngagementStats />

            {/* Levels Program */}
            <LevelsProgram />

            {/* Impact & Value */}
            <ImpactSection />

            {/* Hori Insights */}
            <HoriInsights />
          </div>
        </main>
      </div>
    </div>
  )
}
