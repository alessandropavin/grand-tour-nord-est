'use client'

import { tours } from '@/data'
import Link from 'next/link'

const tourList = Object.entries(tours)

export default function TourMenu() {
  return (
    <main id="main" className="min-h-screen bg-cream text-ink">
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-brand-800 text-cream">
        <div className="absolute inset-0 bg-paper opacity-[0.15]" aria-hidden="true" />
        <div
          className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 md:pt-24">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-accent-200 animate-fade-in">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-400" aria-hidden="true" />
            Guida interattiva · Estate 2026
          </p>

          <h1 className="max-w-3xl font-serif text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl animate-fade-up">
            Grand Tour
            <span className="block text-accent-300">Nord-Est</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80 animate-fade-up delay-100">
            Un viaggio su strada attraverso i gioielli dell&apos;Europa
            centrale, con un assistente Claude AI dedicato a ogni tappa.
          </p>

          {/* Route strip */}
          <nav
            aria-label="Tappe del percorso"
            className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-3 animate-fade-up delay-200"
          >
            {tourList.map(([key, tour], i) => (
              <span key={key} className="flex items-center gap-3">
                <Link
                  href={`/${key}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-4 py-2 text-sm font-medium text-cream/90 transition-colors hover:border-accent-300/60 hover:bg-cream/10"
                >
                  <span aria-hidden="true">{tour.icon}</span>
                  {tour.title}
                </Link>
                {i < tourList.length - 1 && (
                  <span className="text-cream/40" aria-hidden="true">
                    →
                  </span>
                )}
              </span>
            ))}
            <span
              className="inline-flex items-center gap-2 rounded-full border border-dashed border-cream/20 px-4 py-2 text-sm text-cream/50"
              aria-label="Altre tappe in arrivo"
            >
              → Copenaghen &amp; oltre
            </span>
          </nav>
        </div>
      </section>

      {/* ---------- Tour cards ---------- */}
      <section
        aria-labelledby="tappe-heading"
        className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2
              id="tappe-heading"
              className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Le tappe
            </h2>
            <p className="mt-2 text-sand-600">
              Scegli una città per aprire la sua guida interattiva.
            </p>
          </div>
          <span className="hidden shrink-0 text-sm font-medium text-sand-500 sm:block">
            {tourList.length} tappe attive
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tourList.map(([key, tour], i) => (
            <Link
              key={key}
              href={`/${key}`}
              aria-label={`Apri la guida di ${tour.title}`}
              className="group relative flex flex-col rounded-2xl border border-sand-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover focus-visible:-translate-y-1"
            >
              {/* Top row: icon + step number */}
              <div className="mb-5 flex items-start justify-between">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-3xl ring-1 ring-inset ring-brand-100 transition-colors group-hover:bg-accent-50 group-hover:ring-accent-200"
                  aria-hidden="true"
                >
                  {tour.icon}
                </span>
                <span className="font-serif text-2xl font-semibold text-sand-300 tabular-nums transition-colors group-hover:text-accent-300">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="mb-2 flex items-center gap-2">
                <h3 className="font-serif text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-brand-700">
                  {tour.title}
                </h3>
                {tour.status && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-brand-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                    {tour.status}
                  </span>
                )}
              </div>

              <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-sand-600">
                {tour.description}
              </p>

              {/* Meta grid */}
              <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-sand-100 pt-5 text-center">
                <div>
                  <dt className="text-[0.7rem] uppercase tracking-wide text-sand-500">
                    Distanza
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {tour.distance}
                  </dd>
                </div>
                <div className="border-x border-sand-100">
                  <dt className="text-[0.7rem] uppercase tracking-wide text-sand-500">
                    Durata
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {tour.duration.split(' ')[0]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] uppercase tracking-wide text-sand-500">
                    Giorni
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-ink">
                    {tour.days}
                  </dd>
                </div>
              </dl>

              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                Esplora la tappa
                <span
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section
        aria-labelledby="come-funziona"
        className="border-t border-sand-200 bg-sand-50"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2
              id="come-funziona"
              className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Come funziona
            </h2>
            <p className="mt-3 text-sand-600">
              Ogni tappa ha una guida che risponde alle tue domande in tempo
              reale.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: '🤖',
                title: 'Assistente Claude AI',
                body: 'Risponde a domande su cosa vedere, orari e imprevisti, con il contesto della tappa già caricato.',
              },
              {
                icon: '🧭',
                title: 'Guida personale',
                body: 'Consigli concreti su dove mangiare, come muoversi e cosa prenotare in anticipo.',
              },
              {
                icon: '🗺️',
                title: 'Itinerari completi',
                body: 'Tappe con timeline, alternative in caso di pioggia, checklist e note pratiche.',
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-sand-200 bg-white p-7 shadow-soft"
              >
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-2xl ring-1 ring-inset ring-accent-100"
                  aria-hidden="true"
                >
                  {f.icon}
                </div>
                <h3 className="mb-2 font-serif text-xl font-semibold text-ink">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-sand-600">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-sand-200 bg-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-sand-500 sm:flex-row sm:px-8">
          <p className="font-serif text-base text-ink">🌍 Grand Tour Nord-Est</p>
          <p>Costruito con Next.js, Tailwind e Claude AI.</p>
        </div>
      </footer>
    </main>
  )
}
