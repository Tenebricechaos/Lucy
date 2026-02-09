# Lucy AI Evolution Assistant

Lucy is an autonomous, self-evolving AI assistant built on the **Blink SDK**. 

## 🚀 Architecture

- **Frontend**: React + Vite + Tailwind CSS.
- **Intelligence**: Multi-agent system (Chat, Developer, Evolution) powered by `google/gemini-3-flash`.
- **Backend**: Blink Edge Functions (Deno) for heavy server-side processing.
- **Database**: SQLite (via Blink DB) for logs, memory, and evolution history.
- **Real-time**: WebSocket-based streaming via `@blinkdotnew/react`.

## 🛠 Features

1. **Real-time Chat**: Intelligent assistant with access to tools and web search.
2. **Autonomous Agents**: Specialized agents for development and system evolution.
3. **Memory Layer**: Short-term and long-term persistence using Blink DB.
4. **Self-Evolution**: Capability to analyze its own architecture and propose improvements.
5. **System Monitoring**: Integrated logging and evolution tracking.

## 📦 Deployment

This project is ready for instant deployment on the Blink platform.
- The UI is hosted at `{projectId}.live.blink.new`.
- Edge Functions are deployed globally.
- Database is automatically managed.

## 🧬 Evolution Flow

1. **Scan**: Lucy analyzes logs and memory.
2. **Propose**: The Evolution Agent creates a technical proposal.
3. **Review**: The developer reviews the proposed changes in the dashboard.
4. **Evolve**: Once accepted, changes are applied (Simulated sandbox flow).

## 🔑 Configuration

Secrets are managed via the Blink Dashboard. Ensure the following keys are set if you want to use custom providers (optional, as Gemini is default):
- `OPENAI_API_KEY`
- `DEEPSEEK_API_KEY`
- `QWEN_API_KEY`
- `ZHIPU_API_KEY`
- `MOONSHOT_API_KEY`
- `APIFREE_API_KEY`

---
*Built with Lucy Evolution Core v1.0.4*
