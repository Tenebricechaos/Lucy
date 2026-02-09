import React, { useState, useEffect } from 'react'
import { Terminal, Shield, AlertCircle, Info, Trash2, Search } from 'lucide-react'
import { blink } from '@/lib/blink'
import { cn } from '@/lib/utils'

interface LogEntry {
  id: string
  action: string
  details: string
  level: 'info' | 'warn' | 'error' | 'success'
  createdAt: string
}

export function SystemLogs() {
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchLogs()
    // Subscribe to new logs via realtime?
    // For now, poll or just manual refresh
  }, [])

  const fetchLogs = async () => {
    try {
      const list = await blink.db.logs.list({
        orderBy: { created_at: 'desc' },
        limit: 100
      })
      const mapped = list.map((item: any) => ({
        id: String(item.id),
        action: item.action,
        details: item.details,
        level: item.level || 'info',
        createdAt: item.created_at
      }))
      setLogs(mapped as any[])
    } catch (error) {
      console.error('Failed to fetch logs:', error)
    }
  }

  const clearLogs = async () => {
    await blink.db.logs.deleteMany({ where: {} })
    setLogs([])
  }

  const filteredLogs = logs.filter(l => 
    l.action.toLowerCase().includes(search.toLowerCase()) || 
    l.details.toLowerCase().includes(search.toLowerCase())
  )

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'error': return 'text-red-400'
      case 'warn': return 'text-amber-400'
      case 'success': return 'text-emerald-400'
      default: return 'text-accent'
    }
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0d1117]/50">
      <header className="p-8 border-b border-border flex items-center justify-between glass">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Terminal className="text-accent" /> System Logs
          </h1>
          <p className="text-muted-foreground font-mono text-sm">Lucy Orchestrator Activity Stream</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter logs..."
              className="pl-9 pr-4 py-2 bg-background border border-border rounded-lg text-sm outline-none focus:border-accent/50 w-64"
            />
          </div>
          <button 
            onClick={clearLogs}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-destructive/30 text-destructive hover:bg-destructive/10 transition-colors text-sm font-medium"
          >
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto font-mono text-sm">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-background/80 backdrop-blur-sm z-10">
            <tr className="border-b border-border">
              <th className="px-6 py-4 text-muted-foreground font-medium uppercase text-xs">Timestamp</th>
              <th className="px-6 py-4 text-muted-foreground font-medium uppercase text-xs">Level</th>
              <th className="px-6 py-4 text-muted-foreground font-medium uppercase text-xs">Action</th>
              <th className="px-6 py-4 text-muted-foreground font-medium uppercase text-xs">Details</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map(log => (
              <tr key={log.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                <td className="px-6 py-3 text-muted-foreground whitespace-nowrap">
                  {new Date(log.createdAt).toLocaleTimeString()}
                </td>
                <td className="px-6 py-3">
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                    getLevelColor(log.level).replace('text', 'bg').replace('-400', '/10'),
                    getLevelColor(log.level)
                  )}>
                    {log.level}
                  </span>
                </td>
                <td className="px-6 py-3 font-semibold whitespace-nowrap">
                  {log.action}
                </td>
                <td className="px-6 py-3 text-muted-foreground min-w-[300px]">
                  <div className="max-h-20 overflow-y-auto break-all">
                    {log.details}
                  </div>
                </td>
              </tr>
            ))}
            {filteredLogs.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-20 text-center opacity-40">
                  <Shield className="w-12 h-12 mx-auto mb-4" />
                  <p>No activity logs found.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
