'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import type { Tour } from '@/data'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatBotProps {
  tour: Tour
  tappaN: string
}

const suggestedQuestions = {
  monaco: [
    'Quali sono gli orari del Glockenspiel a Marienplatz?',
    'Qual è il miglior ristorante per la cena?',
    'Cosa mi consigli per il giorno 2 con brutto tempo?',
    'Come mi preparo per il viaggio?',
  ],
  berlino: [
    'Quali musei non devo perdermi a Berlino?',
    'Qual è il modo migliore per visitare il Muro di Berlino?',
    'Dove posso mangiare cucina tradizionale tedesca?',
    'Come raggiungo i vari quartieri?',
  ],
}

export default function ChatBot({ tour, tappaN }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Ciao! 👋 Sono il tuo assistente per ${tour.title}. ${tour.description} Hai domande su cosa vedere, dove mangiare, come muoversi o sui preparativi del viaggio?`,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input, tappaN }),
      })

      const data = await response.json()

      if (response.ok) {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.reply,
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, assistantMessage])
      } else {
        throw new Error(data.error || 'Failed to get response')
      }
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: 'assistant',
        content: `Scusa, c'è stato un errore: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const questions =
    suggestedQuestions[tappaN as keyof typeof suggestedQuestions] ||
    suggestedQuestions.monaco

  // Only surface suggestion chips before the traveler has asked anything,
  // to keep the input area calm once the conversation is underway.
  const showSuggestions = messages.length <= 1 && !isLoading

  return (
    <div className="flex h-screen flex-col bg-cream text-ink">
      {/* ---------- Header ---------- */}
      <header className="z-10 shrink-0 bg-brand-800 text-cream shadow-card">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream/10 text-2xl ring-1 ring-inset ring-cream/15"
              aria-hidden="true"
            >
              {tour.icon}
            </span>
            <div className="min-w-0">
              <h1 className="truncate font-serif text-xl font-semibold tracking-tight">
                {tour.title}
              </h1>
              <p className="flex items-center gap-1.5 text-xs text-cream/70">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-brand-300"
                  aria-hidden="true"
                />
                Assistente di viaggio · Claude AI
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-cream/15 bg-cream/5 px-3.5 py-2 text-sm font-semibold text-cream transition-colors hover:bg-cream/15"
          >
            <span aria-hidden="true">←</span>
            <span className="hidden sm:inline">Tappe</span>
          </Link>
        </div>
      </header>

      {/* ---------- Messages ---------- */}
      <div
        className="flex-1 overflow-y-auto bg-paper scrollbar-hide"
        role="log"
        aria-live="polite"
        aria-label="Conversazione con l'assistente"
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6 sm:px-6">
          {messages.map((message) => {
            const isUser = message.role === 'user'
            return (
              <div
                key={message.id}
                className={`flex animate-fade-up items-end gap-2.5 ${
                  isUser ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {!isUser && (
                  <span
                    className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-base ring-1 ring-inset ring-brand-200"
                    aria-hidden="true"
                  >
                    {tour.icon}
                  </span>
                )}
                <div
                  className={`max-w-[80%] px-4 py-3 shadow-soft sm:max-w-md ${
                    isUser
                      ? 'rounded-2xl rounded-br-sm bg-brand-700 text-cream'
                      : 'rounded-2xl rounded-bl-sm border border-sand-200 bg-white text-ink'
                  }`}
                >
                  <p className="whitespace-pre-wrap text-sm leading-relaxed md:text-[0.95rem]">
                    {message.content}
                  </p>
                  <span
                    className={`mt-1.5 block text-[0.7rem] ${
                      isUser ? 'text-cream/60' : 'text-sand-500'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString('it-IT', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            )
          })}

          {isLoading && (
            <div className="flex items-end gap-2.5">
              <span
                className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-base ring-1 ring-inset ring-brand-200"
                aria-hidden="true"
              >
                {tour.icon}
              </span>
              <div className="rounded-2xl rounded-bl-sm border border-sand-200 bg-white px-4 py-3.5 shadow-soft">
                <span className="sr-only">L&apos;assistente sta scrivendo…</span>
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-sand-400" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-sand-400 delay-100" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-sand-400 delay-200" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* ---------- Composer ---------- */}
      <div className="shrink-0 border-t border-sand-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-3.5 sm:px-6">
          {showSuggestions && (
            <div className="mb-3">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-sand-500">
                Domande frequenti
              </p>
              <div className="flex flex-wrap gap-2">
                {questions.map((question, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setInput(question)}
                    className="rounded-full border border-sand-200 bg-sand-50 px-3.5 py-1.5 text-left text-sm text-brand-800 transition-colors hover:border-brand-200 hover:bg-brand-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <label htmlFor="chat-input" className="sr-only">
              Scrivi la tua domanda su {tour.title}
            </label>
            <input
              id="chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Fammi una domanda su questa tappa…"
              autoComplete="off"
              className="flex-1 rounded-xl border border-sand-300 bg-cream px-4 py-3 text-sm text-ink placeholder:text-sand-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 disabled:opacity-60"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Invia messaggio"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-sm font-semibold text-cream transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:bg-sand-300 disabled:text-sand-500"
            >
              <span className="hidden sm:inline">Invia</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M3.105 2.288a.75.75 0 00-.826.95l1.414 4.926A1.5 1.5 0 005.135 9.25h6.115a.75.75 0 010 1.5H5.135a1.5 1.5 0 00-1.442 1.086l-1.414 4.926a.75.75 0 00.826.95 28.897 28.897 0 0015.293-7.155.75.75 0 000-1.114A28.897 28.897 0 003.105 2.288z" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
