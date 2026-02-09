import React, { useState } from 'react'
import { LucyLayout } from './components/layout/LucyLayout'
import { ChatInterface } from './components/chat/ChatInterface'
import { EvolutionDashboard } from './components/evolution/EvolutionDashboard'
import { MemoryBrowser } from './components/memory/MemoryBrowser'
import { SystemLogs } from './components/logs/SystemLogs'
import { useAuth } from './hooks/useAuth'
import { Zap, Shield, ChevronRight } from 'lucide-react'

function App() {
  const { user, loading, login, isAuthenticated } = useAuth()
  const [activeTab, setActiveTab] = useState('chat')

  if (loading) {
    return (
      <div className="h-screen w-full bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-xl lucy-gradient animate-spin cyber-glow" />
          <p className="text-muted-foreground font-mono text-sm animate-pulse tracking-widest uppercase">Initializing Lucy Core...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="h-screen w-full bg-background flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-md w-full glass p-10 rounded-[2.5rem] border-accent/20 relative z-10 cyber-glow">
          <div className="flex flex-col items-center text-center mb-10">
            <div className="w-20 h-20 rounded-3xl lucy-gradient flex items-center justify-center cyber-glow mb-6 transform -rotate-6 hover:rotate-0 transition-transform duration-500">
              <Zap className="w-10 h-10 text-white fill-current" />
            </div>
            <h1 className="text-4xl font-black tracking-tighter mb-2">
              LUCY <span className="text-accent italic">EVO</span>
            </h1>
            <p className="text-muted-foreground text-sm font-medium uppercase tracking-[0.2em] opacity-60">
              Autonomous Evolution Assistant
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-muted/50 border border-border">
                <Shield className="w-5 h-5 text-accent" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Authentication is managed via <span className="text-foreground font-semibold">Blink Secure Proxy</span>. 
                  Your neural patterns and evolution history are encrypted.
                </p>
              </div>
            </div>

            <button
              onClick={login}
              className="w-full group flex items-center justify-between p-5 rounded-2xl lucy-gradient text-white font-bold shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span className="text-lg">Authorize Access</span>
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="pt-6 flex justify-center gap-6 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg" alt="OpenAI" className="h-5 invert" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/bd/Google_Logo.svg" alt="Google" className="h-5 invert" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <LucyLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'chat' && <ChatInterface />}
      {activeTab === 'evolution' && <EvolutionDashboard />}
      {activeTab === 'memory' && <MemoryBrowser />}
      {activeTab === 'logs' && <SystemLogs />}
    </LucyLayout>
  )
}

export default App
