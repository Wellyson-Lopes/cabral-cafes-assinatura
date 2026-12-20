import { Asset } from '../components/Asset'
import { AmbienteArte } from '../components/Arte'
import { VideoLoop } from '../components/VideoLoop'

type Passo = { img: string; titulo: string; texto: string; alt: string; video?: string; rotuloVideo?: string }

const PASSOS: Passo[] = [
  {
    img: 'amb-coado',
    titulo: 'Escolha o seu café',
    texto: 'Fique com um café da vitrine ou deixe a nossa curadoria escolher um especial diferente a cada entrega.',
    alt: 'Mão despejando água quente num coador de cerâmica',
  },
  {
    img: 'amb-moendo',
    titulo: 'Em grão ou moído, no seu ritmo',
    texto: 'Receba em grão para moer na hora, ou moído do jeito certo para o seu preparo. Mensal ou quinzenal.',
    alt: 'Mãos girando a manivela de um moedor de café manual',
    video: 'video-moedor',
    rotuloVideo: 'Grãos de café caindo em câmera lenta dentro de um moedor manual',
  },
  {
    img: 'amb-caixa',
    titulo: 'Receba em casa',
    texto: 'Os pacotes chegam bem fechados, prontos para o seu bom momento. É só abrir e passar o café.',
    alt: 'Caixa da assinatura aberta com pacotes de café e grãos soltos',
  },
]

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="secao secao--creme como" aria-labelledby="como-titulo">
      <div className="container">
        <header className="secao__cabeca" data-revelar>
          <p className="sobretitulo">A assinatura</p>
          <h2 id="como-titulo" className="titulo">
            Café especial em casa, <em>sem complicação.</em>
          </h2>
        </header>
        <ol className="como__passos">
          {PASSOS.map((p, i) => (
            <li key={p.img} className="passo" data-revelar>
              <div className="passo__imagem moldura">
                {(() => {
                  const foto = <Asset nome={p.img} alt={p.alt} ajuste="cover" sizes="(max-width: 899px) 92vw, 30vw" fallback={<AmbienteArte nome={p.img} />} />
                  return p.video ? <VideoLoop nome={p.video} rotulo={p.rotuloVideo ?? p.alt} reserva={foto} /> : foto
                })()}
              </div>
              <span className="passo__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="passo__titulo">{p.titulo}</h3>
              <p className="passo__texto">{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
