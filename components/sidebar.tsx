"use client"

import { Menu, BarChart3, Users, TrendingUp, Settings, HelpCircle, LogOut, Map } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface SidebarProps {
  open: boolean
  onToggle: () => void
}

export function Sidebar({ open, onToggle }: SidebarProps) {
  const pathname = usePathname()

  const navItems = [
    { icon: BarChart3, label: "Dashboard", href: "/" },
    { icon: Users, label: "Rede Âncora", href: "/rede-ancora" },
    { icon: TrendingUp, label: "Análises", href: "/analises" },
    { icon: Map, label: "Mapa de Mecânicas", href: "/mapa" },
    { icon: Settings, label: "Configurações", href: "/settings" },
    { icon: HelpCircle, label: "Ajuda", href: "/ajuda" },
  ]

  return (
    <aside
      className={`${open ? "w-64" : "w-20"} bg-primary text-white transition-all duration-300 flex flex-col border-r border-primary/20 dark:bg-sidebar dark:border-sidebar-border dark:bg-[#0a0f15]`}
    >
      {/* Logo */}
      <div className="p-4 flex items-center justify-between">
        {open && <span className="font-bold text-lg">Horizon</span>}
        <button onClick={onToggle} className="p-1 hover:bg-white/10 rounded transition-colors">
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                isActive ? "bg-white/20 dark:bg-primary/40" : "hover:bg-white/10 dark:hover:bg-white/5"
              }`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {open && <span className="text-sm">{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-2 py-4 border-t border-white/10">
        <button className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/10 rounded-lg transition">
          <LogOut className="w-5 h-5" />
          {open && <span className="text-sm">Sair</span>}
        </button>
      </div>
    </aside>
  )
}
