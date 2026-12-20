import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'

type Aviso = { id: number; texto: string; link?: { href: string; rotulo: string } }

type Ctx = {
  /** índice do café escolhido no configurador de planos (-1 = curadoria) */
  cafePlano: number
  escolherCafePlano: (i: number) => void
  /** abre a ficha de detalhes de um café */
  detalhe: number | null
  abrirDetalhe: (i: number | null) => void
  /** leva a vitrine até um café (registrado pela própria vitrine) */
  vitrineIr: React.MutableRefObject<((i: number) => void) | null>
  aviso: Aviso | null
  avisar: (texto: string, link?: Aviso['link']) => void
  fecharAviso: () => void
  introAcabou: boolean
  setIntroAcabou: (v: boolean) => void
}

const Contexto = createContext<Ctx | null>(null)

export function ProvedorApp({ children }: { children: ReactNode }) {
  const [cafePlano, escolherCafePlano] = useState(-1)
  const [detalhe, abrirDetalhe] = useState<number | null>(null)
  const [aviso, setAviso] = useState<Aviso | null>(null)
  const [introAcabou, setIntroAcabou] = useState(false)
  const vitrineIr = useRef<((i: number) => void) | null>(null)
  const timer = useRef<number>(0)

  const avisar = useCallback((texto: string, link?: Aviso['link']) => {
    window.clearTimeout(timer.current)
    setAviso({ id: Date.now(), texto, link })
    timer.current = window.setTimeout(() => setAviso(null), 7000)
  }, [])
  const fecharAviso = useCallback(() => setAviso(null), [])

  const valor = useMemo(
    () => ({ cafePlano, escolherCafePlano, detalhe, abrirDetalhe, vitrineIr, aviso, avisar, fecharAviso, introAcabou, setIntroAcabou }),
    [cafePlano, detalhe, aviso, avisar, fecharAviso, introAcabou],
  )
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export function useApp() {
  const c = useContext(Contexto)
  if (!c) throw new Error('useApp fora do ProvedorApp')
  return c
}
