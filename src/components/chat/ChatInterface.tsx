import React, { useState, useEffect, useRef } from 'react'
import { Send, Bot, User, Sparkles, Loader2, BrainCircuit } from 'lucide-react'
import { lucy } from '@/lib/lucy/orchestrator'
import { blink } from '@/lib/blink'
import { cn } from '@/lib/utils'
import { useAgent } from '@blinkdotnew/react'

export function ChatInterface() {
  const [isThinking, setIsThinking] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
  } = useAgent({
    agent: lucy.getAgent('chat'),
    onFinish: (response) => {
      lucy.logAction('system', 'chat_response', { length: response.text.length })
    }
  })

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div className="flex-1 flex flex-col h-full relative p-6">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Bot className="text-accent" /> Lucy Assistant
          </h1>
          <p className="text-muted-foreground text-sm">Autonomous Evolution v1.0.4-alpha</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-mono animate-pulse">
            ORCHESTRATOR ONLINE
          </div>
        </div>
      </header>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-6 pr-4 scroll-smooth"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
            <div className="w-16 h-16 rounded-2xl lucy-gradient flex items-center justify-center cyber-glow mb-4">
              <BrainCircuit className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-medium">Hello, I am Lucy.</h3>
            <p className="max-w-md">
              I am an autonomous assistant designed to evolve. I can manage tasks, 
              analyze data, and even improve my own source code.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-8 max-w-lg w-full">
              {['Analyze my code', 'Check evolution status', 'Explain your memory', 'Self-improvement plan'].map(s => (
                <button key={s} className="p-3 rounded-xl border border-border hover:bg-muted text-sm transition-colors text-left">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, idx) => (
          <div
            key={m.id || idx}
            className={cn(
              "flex gap-4 p-4 rounded-2xl animate-fade-in",
              m.role === 'user' ? "bg-muted/30 ml-auto max-w-[80%]" : "bg-primary/5 mr-auto max-w-[90%] border border-primary/10"
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center",
              m.role === 'user' ? "bg-secondary" : "lucy-gradient"
            )}>
              {m.role === 'user' ? <User className="w-5 h-5" /> : <Sparkles className="w-5 h-5 text-white" />}
            </div>
            <div className="space-y-2 flex-1 min-w-0">
              <p className="text-sm font-semibold opacity-50 uppercase tracking-wider">
                {m.role === 'user' ? 'Developer' : 'Lucy'}
              </p>
              <div className="prose prose-invert max-w-none text-sm leading-relaxed whitespace-pre-wrap">
                {m.content}
              </div>
              {m.parts?.map((part, pIdx) => (
                part.type === 'tool-invocation' && (
                  <div key={pIdx} className="mt-2 p-3 rounded-xl bg-background/50 border border-border flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-accent">
                      <Sparkles className="w-3 h-3" /> Tool: {part.toolName}
                    </div>
                    {part.state === 'pending' && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Loader2 className="w-3 h-3 animate-spin" /> Executing neural command...
                      </div>
                    )}
                    {part.state === 'result' && (
                      <pre className="text-[10px] text-muted-foreground overflow-x-auto bg-black/20 p-2 rounded-lg max-h-40">
                        <code>{JSON.stringify(part.output, null, 2)}</code>
                      </pre>
                    )}
                  </div>
                )
              ))}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-4 p-4 rounded-2xl bg-primary/5 mr-auto max-w-[90%] border border-primary/10">
            <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center lucy-gradient">
              <Loader2 className="w-5 h-5 text-white animate-spin" />
            </div>
            <div className="space-y-2 flex-1">
              <p className="text-sm font-semibold opacity-50 uppercase tracking-wider underline decoration-accent/50 underline-offset-4 decoration-2">
                Thinking...
              </p>
              <div className="flex gap-1 h-4 items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0.2s' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6">
        <form 
          onSubmit={handleSubmit}
          className="relative group"
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-500" />
          <div className="relative flex items-center bg-card border border-border rounded-2xl overflow-hidden shadow-2xl">
            <input
              value={input}
              onChange={handleInputChange}
              placeholder="Command Lucy or ask a question..."
              className="flex-1 bg-transparent px-6 py-4 outline-none text-sm placeholder:text-muted-foreground"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="mr-3 p-2.5 rounded-xl lucy-gradient text-white hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all duration-200 shadow-lg"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
        <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground uppercase tracking-widest px-2">
          <div className="flex gap-4">
            <span>MEM: 124MB</span>
            <span>AGENTS: 3 ACTIVE</span>
            <span>MODEL: GEMINI-3-FLASH</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent cyber-glow" />
            <span>ENCRYPTED CHANNEL</span>
          </div>
        </div>
      </div>
    </div>
  )
}
