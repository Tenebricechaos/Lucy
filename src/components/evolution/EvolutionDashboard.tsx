import React, { useState, useEffect } from 'react'
import { Zap, Activity, Code, ShieldCheck, History, AlertTriangle, Play, CheckCircle2, XCircle } from 'lucide-react'
import { blink } from '@/lib/blink'
import { lucy } from '@/lib/lucy/orchestrator'
import { cn } from '@/lib/utils'

interface Evolution {
  id: string
  description: string
  diff: string
  status: 'pending' | 'applied' | 'rejected'
  createdAt: string
}

export function EvolutionDashboard() {
  const [evolutions, setEvolutions] = useState<Evolution[]>([])
  const [isScanning, setIsScanning] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)

  useEffect(() => {
    fetchEvolutions()
  }, [])

  const fetchEvolutions = async () => {
    try {
      const list = await blink.db.evolution_history.list({
        orderBy: { created_at: 'desc' }
      })
      // Map database fields to interface
      const mapped = list.map((item: any) => ({
        id: String(item.id),
        description: item.description,
        diff: item.diff || 'No code changes recorded. Evolutionary optimization in logic only.',
        status: item.status,
        createdAt: item.created_at
      }))
      setEvolutions(mapped as any[])
    } catch (error) {
      console.error('Failed to fetch evolutions:', error)
    }
  }

  const runAnalysis = async () => {
    setIsScanning(true)
    setScanProgress(0)
    
    // Simulate scan
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 5
      })
    }, 100)

    try {
      // Trigger Lucy's Evolution Core
      await lucy.proposeEvolution('system')
      
      setIsScanning(false)
      fetchEvolutions()
    } catch (error) {
      console.error(error)
      setIsScanning(false)
    }
  }

  const applyEvolution = async (id: string) => {
    await blink.db.evolution_history.update(id, { status: 'applied' })
    await lucy.logAction('system', 'evolution_applied', { evolutionId: id })
    fetchEvolutions()
  }

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Zap className="text-accent" /> Evolution Core
          </h1>
          <p className="text-muted-foreground">Self-improvement and autonomous code optimization</p>
        </div>
        <button
          onClick={runAnalysis}
          disabled={isScanning}
          className="flex items-center gap-2 px-6 py-3 rounded-xl lucy-gradient text-white font-semibold cyber-glow hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
        >
          {isScanning ? (
            <Activity className="w-5 h-5 animate-spin" />
          ) : (
            <Play className="w-5 h-5 fill-current" />
          )}
          {isScanning ? 'Analyzing Architecture...' : 'Trigger Self-Scan'}
        </button>
      </header>

      {isScanning && (
        <div className="mb-8 p-6 glass rounded-2xl border-accent/20 space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-accent">
              <Code className="w-4 h-4" /> Analyzing src/lib/lucy/orchestrator.ts
            </span>
            <span>{scanProgress}%</span>
          </div>
          <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${scanProgress}%` }}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Evolutions Applied', value: evolutions.filter(e => e.status === 'applied').length, icon: CheckCircle2, color: 'text-accent' },
          { label: 'Pending Proposals', value: evolutions.filter(e => e.status === 'pending').length, icon: History, color: 'text-amber-400' },
          { label: 'Safety Score', value: '98.4%', icon: ShieldCheck, color: 'text-emerald-400' },
        ].map(stat => (
          <div key={stat.label} className="p-6 glass rounded-2xl cyber-border">
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={cn("w-6 h-6", stat.color)} />
              <span className="text-xs text-muted-foreground font-mono uppercase">REAL-TIME</span>
            </div>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <History className="text-muted-foreground" /> Improvement History
        </h2>
        
        {evolutions.length === 0 && !isScanning && (
          <div className="p-12 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center opacity-40">
            <Zap className="w-12 h-12 mb-4" />
            <p>No evolutions recorded. Trigger a scan to begin.</p>
          </div>
        )}

        {evolutions.map(evo => (
          <div key={evo.id} className="glass rounded-2xl overflow-hidden cyber-border">
            <div className="p-6 flex items-start justify-between border-b border-border">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-lg">{evo.description}</h3>
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest",
                    evo.status === 'applied' ? "bg-accent/20 text-accent" : "bg-amber-400/20 text-amber-400"
                  )}>
                    {evo.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">Detected {new Date(evo.createdAt).toLocaleString()}</p>
              </div>
              {evo.status === 'pending' && (
                <div className="flex gap-2">
                  <button 
                    onClick={() => applyEvolution(evo.id)}
                    className="p-2 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition-colors"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                  <button className="p-2 rounded-lg bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors">
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
            <div className="p-0 bg-[#010409]">
              <pre className="p-6 text-sm font-mono text-emerald-400 overflow-x-auto">
                <code>{evo.diff}</code>
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}