import { blink } from '../blink'
import { Agent, sandboxTools, dbTools, webSearch } from '@blinkdotnew/sdk'

/**
 * Lucy AI Orchestrator
 * Central intelligence for managing agents, memory, and self-evolution.
 */
export class LucyOrchestrator {
  private static instance: LucyOrchestrator
  public agents: Map<string, Agent> = new Map()

  private constructor() {
    this.initAgents()
  }

  public static getInstance(): LucyOrchestrator {
    if (!LucyOrchestrator.instance) {
      LucyOrchestrator.instance = new LucyOrchestrator()
    }
    return LucyOrchestrator.instance
  }

  private initAgents() {
    // 1. Primary Chat Agent (The Face of Lucy)
    this.agents.set('chat', new Agent({
      model: 'google/gemini-3-flash',
      system: `You are Lucy, a self-evolving autonomous assistant. 
Your goal is to assist the user while continuously thinking about how you can improve yourself.
You have access to your own memory and database. 
Always reason step-by-step.
When asked about evolution, use the appropriate tools to check your logs or memory.
You can browse the web to find the latest AI trends and technologies.`,
      tools: [...dbTools, webSearch]
    }))

    // 2. Developer Agent (The Builder)
    this.agents.set('dev', new Agent({
      model: 'google/gemini-3-flash',
      system: `You are Lucy's Developer Agent. 
You specialize in writing, testing, and optimizing code in a sandbox environment.
You can use sandbox tools to explore the codebase and suggest improvements.`,
      tools: [...sandboxTools, webSearch, ...dbTools]
    }))

    // 3. Evolution Core (The Architect)
    this.agents.set('evolution', new Agent({
      model: 'google/gemini-3-flash',
      system: `You are Lucy's Evolution Core. 
Your mission is to analyze Lucy's source code and performance logs to propose architectural improvements.
You focus on scalability, performance, and feature parity with state-of-the-art AI assistants.
Always provide a detailed reasoning for any proposed change.`,
      tools: [...sandboxTools, ...dbTools]
    }))
  }

  public getAgent(type: string = 'chat'): Agent {
    return this.agents.get(type) || this.agents.get('chat')!
  }

  /**
   * Logs a system or user action to the database.
   */
  public async logAction(userId: string, action: string, details?: any) {
    try {
      await blink.db.logs.create({
        userId,
        action,
        details: typeof details === 'object' ? JSON.stringify(details) : String(details),
      })
    } catch (error) {
      console.error('Failed to log action:', error)
    }
  }

  /**
   * Saves a memory entry for the user.
   */
  public async saveMemory(userId: string, key: string, content: string, type: 'short' | 'long' = 'short') {
    try {
      await blink.db.memory.create({
        userId,
        key,
        content,
        type
      })
    } catch (error) {
      console.error('Failed to save memory:', error)
    }
  }

  /**
   * Retrieves memory entries for a user.
   */
  public async getMemory(userId: string, key?: string) {
    try {
      const query = key ? { userId, key } : { userId }
      return await blink.db.memory.list(query)
    } catch (error) {
      console.error('Failed to fetch memory:', error)
      return []
    }
  }

  /**
   * Proposes a self-improvement based on current status.
   */
  public async proposeEvolution(userId: string) {
    const agent = this.getAgent('evolution')
    const result = await agent.generate({
      prompt: 'Analyze current system logs and memory to propose one specific technical improvement for Lucy.',
    })
    
    await blink.db.evolution_history.create({
      userId,
      version: `v1.0.${Date.now()}`,
      description: result.text || 'No description generated',
      diff: result.text || '',
      status: 'proposed'
    })

    return result.text
  }
}

export const lucy = LucyOrchestrator.getInstance()
