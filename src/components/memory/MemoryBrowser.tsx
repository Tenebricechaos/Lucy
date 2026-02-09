import React, { useState, useEffect } from 'react'
import { Database, Search, Filter, Trash2, Clock, Globe, Shield, Tag } from 'lucide-react'
import { blink } from '@/lib/blink'
import { cn } from '@/lib/utils'

interface MemoryItem {
  id: string
  key: string
  content: string
  type: 'short' | 'long'
  createdAt: string
}

export function MemoryBrowser() {
  const [memories, setMemories] = useState<MemoryItem[]>([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'short' | 'long'>('all')

  useEffect(() => {
    fetchMemories()
  }, [])

  const fetchMemories = async () => {
    try {
      const list = await blink.db.memory.list({
        orderBy: { created_at: 'desc' }
      })
      const mapped = list.map((item: any) => ({
        id: String(item.id),
        key: item.key,
        content: item.content,
        type: item.type as 'short' | 'long',
        createdAt: item.created_at
      }))
      setMemories(mapped as any[])
    } catch (error) {
      console.error('Failed to fetch memories:', error)
    }
  }

  const deleteMemory = async (id: string) => {
    await blink.db.memory.delete(id)
    fetchMemories()
  }

  const filteredMemories = memories.filter(m => {
    const matchesSearch = m.key.toLowerCase().includes(search.toLowerCase()) || 
                         m.content.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'all' || m.type === filter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Database className="text-accent" /> Memory Repository
        </h1>
        <p className="text-muted-foreground">Autonomous persistence layer for contextual awareness</p>
      </header>

      <div className="flex gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search patterns, keys, or contents..."
            className="w-full pl-12 pr-6 py-3 bg-muted/50 border border-border rounded-xl outline-none focus:border-accent/50 transition-colors"
          />
        </div>
        <div className="flex bg-muted/50 p-1 rounded-xl border border-border">
          {['all', 'short', 'long'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={cn(
                "px-6 py-2 rounded-lg text-sm font-medium transition-all capitalize",
                filter === f ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMemories.length === 0 && (
          <div className="col-span-full py-20 text-center opacity-40">
            <Database className="w-12 h-12 mx-auto mb-4" />
            <p>No memory records found matching your criteria.</p>
          </div>
        )}

        {filteredMemories.map(memo => (
          <div key={memo.id} className="glass rounded-2xl p-6 cyber-border group flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-accent" />
                <span className="text-sm font-bold font-mono text-accent uppercase">{memo.key}</span>
              </div>
              <button 
                onClick={() => deleteMemory(memo.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-sm leading-relaxed mb-6 flex-1 line-clamp-4">
              {memo.content}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="w-3.5 h-3.5" />
                {new Date(memo.createdAt).toLocaleDateString()}
              </div>
              <div className={cn(
                "flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest",
                memo.type === 'long' ? "bg-emerald-400/10 text-emerald-400" : "bg-primary/20 text-primary"
              )}>
                {memo.type === 'long' ? <Globe className="w-3 h-3" /> : <Shield className="w-3 h-3" />}
                {memo.type} TERM
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
