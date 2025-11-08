"use client"

import { Bell, Settings, User, Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/theme-provider"

export function Header() {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="border-b border-border bg-background dark:bg-[#0a0f15] dark:border-[#1f2937]">
      <div className="px-8 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-secondary dark:text-[#8b9ab0]">Última atualização: Agora</h2>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-card dark:hover:bg-[#111820] rounded-lg transition">
            <Bell className="w-5 h-5 text-foreground" />
          </button>
          <button className="p-2 hover:bg-card dark:hover:bg-[#111820] rounded-lg transition">
            <Settings className="w-5 h-5 text-foreground" />
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-card dark:hover:bg-[#111820] rounded-lg transition"
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon className="w-5 h-5 text-foreground" />
            ) : (
              <Sun className="w-5 h-5 text-foreground" />
            )}
          </button>
          <button className="p-2 hover:bg-card dark:hover:bg-[#111820] rounded-lg transition">
            <User className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>
    </header>
  )
}
