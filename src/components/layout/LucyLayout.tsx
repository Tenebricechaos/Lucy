import React from 'react'
import { MessageSquare, Zap, Database, Terminal, Settings, User } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LucyLayoutProps {
  children: React.ReactNode
  activeTab: string
  setActiveTab: (tab: string) => void
}

export function LucyLayout({ children, activeTab, setActiveTab }: LucyLayoutProps) {
  const menuItems = [
    { id: 'chat', label: 'Lucy Chat', icon: MessageSquare },
    { id: 'evolution', label: 'Evolution', icon: Zap },
    { id: 'memory', label: 'Memory', icon: Database },
    { id: 'logs', label: 'System Logs', icon: Terminal },
  ]

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border flex flex-col glass z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg lucy-gradient flex items-center justify-center cyber-glow">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">Lucy <span className="text-accent">Evo</span></span>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                activeTab === item.id 
                  ? "bg-primary/10 text-accent border border-accent/20" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                activeTab === item.id ? "text-accent" : "group-hover:text-foreground"
              )} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-border space-y-2">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted text-muted-foreground transition-colors">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 border border-border">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent">
              <User className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Developer</p>
              <p className="text-xs text-muted-foreground truncate">Admin Mode</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />
        
        {children}
      </main>
    </div>
  )
}
