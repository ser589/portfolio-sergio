import { useState } from 'react'
import { perfil, projetos, habilidades, trajetoria } from './dados.js'

const wrap = 'mx-auto w-full max-w-5xl px-5 sm:px-8'
const h2 = 'font-display text-3xl font-bold tracking-tight sm:text-4xl'
const secoes = [['projetos', 'Trabalhos'], ['sobre', 'Sobre']]

function Miniatura({ layout }) {
  const bloco = 'rounded-sm bg-accent'
  return (
    <div aria-hidden="true" className="flex h-44 items-center justify-center border-b border-line bg-bg p-6">
      {layout === 'grade' && (
        <div className="grid h-full w-full grid-cols-3 gap-2">
          {[90, 35, 20, 20, 55, 35].map((o, i) => <div key={i} className={bloco} style={{ opacity: o / 100 }} />)}
        </div>
      )}
      {layout === 'painel' && (
        <div className="flex h-full w-full items-end gap-2">
          {[35, 55, 45, 70, 60, 85, 100].map((h, i) => <div key={i} className={`${bloco} flex-1`} style={{ height: `${h}%` }} />)}
        </div>
      )}
      {layout === 'celular' && (
        <div className="flex h-full w-20 flex-col gap-2 rounded-xl border-2 border-accent p-2">
          <div className={`${bloco} h-10`} />
          <div className={`${bloco} h-3 opacity-40`} />
          <div className={`${bloco} h-3 w-2/3 opacity-40`} />
          <div className={`${bloco} mt-auto h-4`} />
        </div>
      )}
    </div>
  )
}

export default function App() {
  const [filtro, setFiltro] = useState('Todos')
  const tipos = ['Todos', ...new Set(projetos.map((p) => p.tipo))]
  const visiveis = projetos.filter((p) => filtro === 'Todos' || p.tipo === filtro)

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-[env(safe-area-inset-top,0px)] z-10 border-b border-line bg-bg">
        <nav className={`${wrap} flex flex-wrap items-center justify-between gap-3 py-4`}>
          <a href="#inicio" className="font-display text-lg font-bold">{perfil.nome}</a>
          <ul className="flex gap-5 text-sm font-medium text-muted">
            {secoes.map(([id, nome]) => (
              <li key={id}><a href={`#${id}`} className="hover:text-accent">{nome}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section id="inicio" className="bg-accent text-on-accent">
          <div className={`${wrap} grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[1fr_auto]`}>
            <div className="min-w-0">
              <p className="font-semibold">{perfil.cargo} · {perfil.local}</p>
              <h1 className="mt-4 text-balance font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{perfil.chamada}</h1>
              <p className="mt-5 max-w-xl text-lg">{perfil.resumo}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projetos" className="rounded-full bg-on-accent px-6 py-3 font-semibold text-accent">Ver trabalhos</a>
              </div>
            </div>
            <div aria-hidden="true" className="order-first flex size-32 items-center justify-center rounded-full border-4 border-on-accent font-display text-6xl font-bold md:order-none md:size-60 md:text-9xl">
              {perfil.nome[0]}
            </div>
          </div>
        </section>

        <section id="projetos" className={`${wrap} py-14`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className={h2}>Trabalhos</h2>
            <div role="group" aria-label="Filtrar trabalhos" className="flex gap-2">
              {tipos.map((t) => (
                <button key={t} onClick={() => setFiltro(t)} aria-pressed={filtro === t}
                  className="cursor-pointer rounded-full border border-line px-4 py-1.5 text-sm font-medium aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent">
                  {t}
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiveis.map((p) => (
              <li key={p.titulo} className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
                <Miniatura layout={p.layout} />
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="font-display text-xl font-bold">{p.titulo}</h3>
                  <p className="text-muted">{p.descricao}</p>
                  <p className="mt-auto pt-2 text-sm font-medium text-accent">{p.tags.join(' · ')}</p>
                  {p.url && <a href={p.url} target="_blank" rel="noreferrer" className="font-semibold underline">Abrir trabalho</a>}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="sobre" className={`${wrap} grid gap-14 py-14 md:grid-cols-2`}>
          <div>
            <h2 className={h2}>Habilidades</h2>
            <dl className="mt-8 space-y-7">
              {habilidades.map((h) => (
                <div key={h.grupo}>
                  <dt className="font-semibold">{h.grupo}</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {h.itens.map((i) => <span key={i} className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm">{i}</span>)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={h2}>Trajetória</h2>
            <ol className="mt-8 space-y-8">
              {trajetoria.map((t) => (
                <li key={t.titulo} className="border-t border-line pt-4">
                  <p className="text-sm font-medium text-accent">{t.periodo}</p>
                  <h3 className="mt-1 text-lg font-semibold">{t.titulo} · {t.local}</h3>
                  <p className="mt-1 text-muted">{t.descricao}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

      </main>

      <footer className={`${wrap} py-8 text-sm text-muted`}>© {new Date().getFullYear()} {perfil.nome}</footer>
    </div>
  )
}
