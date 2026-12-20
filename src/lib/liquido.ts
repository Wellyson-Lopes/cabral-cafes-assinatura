/**
 * Fundo de líquido sedoso em WebGL puro (sem bibliotecas).
 * - Uma cor por cena, com transição suave (a cor é interpolada fora do shader).
 * - Resolução reduzida e DPR limitado: o cetim é macio, então quase não perde nitidez.
 * - Para sozinho quando a aba fica oculta ou a seção sai da tela.
 * - Com "reduzir movimento", desenha um quadro parado.
 */
import gsap from 'gsap'
import { hexParaRgb } from './util'

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * .5 + .5; gl_Position = vec4(aPos, 0., 1.); }
`

const FRAG = `
precision mediump float;
varying vec2 vUv;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uCor;
uniform vec2 uMouse;
uniform float uTom;     // -1 escurece, +1 clareia a área do texto (garante contraste)
uniform vec2 uScrim;    // x: lado esquerdo (computador), y: parte de baixo (celular)

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0., a = .5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = m * p; a *= .5; }
  return v;
}
float altura(vec2 p, float t){
  float w = fbm(p * .85 + vec2(t * .035, -t * .028));
  float w2 = fbm(p * 1.6 - vec2(t * .02, t * .04) + w * 1.3);
  return sin((p.x * 1.1 + p.y * .7) * 2.1 + w * 5.2 + w2 * 2.4 + t * .12) * .5 + .5;
}

void main(){
  float asp = uRes.x / uRes.y;
  vec2 p = (vUv - .5) * vec2(asp, 1.) * 1.55;
  p += uMouse * .06;
  float t = uTime;
  float e = .015;
  float h  = altura(p, t);
  float hx = altura(p + vec2(e, 0.), t);
  float hy = altura(p + vec2(0., e), t);
  vec3 n = normalize(vec3((h - hx) / e * .09, (h - hy) / e * .09, 1.));
  vec3 luz = normalize(vec3(-.45, .55, .9));
  float dif = dot(n, luz);
  vec3 refl = reflect(-luz, n);
  float esp = pow(max(refl.z, 0.), 26.);

  vec3 cor = uCor * (.86 + .22 * dif) + vec3(1., .96, .9) * esp * .16;
  cor += (h - .5) * .035;

  // vinheta leve
  float vig = smoothstep(1.25, .35, length((vUv - .5) * vec2(asp * .7, 1.)));
  cor *= mix(.9, 1., vig);

  // área do texto: escurece (texto claro) ou clareia (texto escuro)
  float s = uScrim.x * smoothstep(.62, .0, vUv.x) + uScrim.y * smoothstep(.55, .0, vUv.y);
  cor = mix(cor, cor * (1. + uTom * .14), clamp(s, 0., 1.));

  // pontilhado anti-faixas
  cor += (hash(gl_FragCoord.xy + t) - .5) / 255. * 2.;
  gl_FragColor = vec4(cor, 1.);
}
`

type Opcoes = { cor: string; tom: number; reduzido: boolean }

export class Liquido {
  private gl: WebGLRenderingContext
  private u: Record<string, WebGLUniformLocation | null> = {}
  private cor = { r: 0, g: 0, b: 0 }
  private tom = { v: 0 }
  private mouse = { x: 0, y: 0, tx: 0, ty: 0 }
  private scrim = [1, 0]
  private tempo = 0
  private rodando = false
  private visivel = true
  private abaVisivel = !document.hidden
  private ro: ResizeObserver
  private io: IntersectionObserver
  private reduzido: boolean
  private ultimo = 0

  static suportado() {
    try {
      const c = document.createElement('canvas')
      return !!(c.getContext('webgl') || c.getContext('experimental-webgl'))
    } catch {
      return false
    }
  }

  constructor(private canvas: HTMLCanvasElement, op: Opcoes) {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: 'low-power' })
    if (!gl) throw new Error('WebGL indisponível')
    this.gl = gl
    this.reduzido = op.reduzido
    this.criarPrograma()
    const [r, g, b] = hexParaRgb(op.cor)
    Object.assign(this.cor, { r: r / 255, g: g / 255, b: b / 255 })
    this.tom.v = op.tom
    this.tempo = 12 + Math.random() * 20

    this.ro = new ResizeObserver(() => this.redimensionar())
    this.ro.observe(canvas)
    this.io = new IntersectionObserver(([e]) => {
      this.visivel = e.isIntersecting
      this.atualizarLaco()
    })
    this.io.observe(canvas)
    document.addEventListener('visibilitychange', this.aoMudarAba)
    canvas.addEventListener('webglcontextlost', this.aoPerderContexto, false)
    this.redimensionar()
    this.desenhar()
    canvas.classList.add('is-pronto')
  }

  private criarPrograma() {
    const gl = this.gl
    const sh = (tipo: number, src: string) => {
      const s = gl.createShader(tipo)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader')
      return s
    }
    const p = gl.createProgram()!
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link')
    gl.useProgram(p)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(p, 'aPos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    for (const n of ['uRes', 'uTime', 'uCor', 'uMouse', 'uTom', 'uScrim']) this.u[n] = gl.getUniformLocation(p, n)
    return p
  }

  private redimensionar = () => {
    const celular = window.matchMedia('(max-width: 899px)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, celular ? 1 : 1.5)
    const escala = celular ? 0.5 : 0.55
    const w = Math.max(2, Math.round(this.canvas.clientWidth * dpr * escala))
    const h = Math.max(2, Math.round(this.canvas.clientHeight * dpr * escala))
    this.scrim = celular ? [0, 1] : [1, 0]
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w
      this.canvas.height = h
      this.gl.viewport(0, 0, w, h)
    }
    this.desenhar()
  }

  private aoMudarAba = () => {
    this.abaVisivel = !document.hidden
    this.atualizarLaco()
  }

  private aoPerderContexto = (e: Event) => {
    e.preventDefault()
    this.parar()
    this.canvas.classList.remove('is-pronto')
  }

  private quadro = (_t: number, dt: number) => {
    this.tempo += Math.min(dt, 50) / 1000
    this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.04
    this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.04
    // ~30 qps no celular basta para um líquido lento
    const agora = performance.now()
    if (this.canvas.width < 500 && agora - this.ultimo < 30) return
    this.ultimo = agora
    this.desenhar()
  }

  private atualizarLaco() {
    const deve = !this.reduzido && this.visivel && this.abaVisivel
    if (deve && !this.rodando) {
      gsap.ticker.add(this.quadro)
      this.rodando = true
    } else if (!deve && this.rodando) this.parar()
  }

  private parar() {
    gsap.ticker.remove(this.quadro)
    this.rodando = false
  }

  desenhar() {
    const gl = this.gl
    if (gl.isContextLost()) return
    gl.uniform2f(this.u.uRes, this.canvas.width, this.canvas.height)
    gl.uniform1f(this.u.uTime, this.tempo)
    gl.uniform3f(this.u.uCor, this.cor.r, this.cor.g, this.cor.b)
    gl.uniform2f(this.u.uMouse, this.mouse.x, this.mouse.y)
    gl.uniform1f(this.u.uTom, this.tom.v)
    gl.uniform2f(this.u.uScrim, this.scrim[0], this.scrim[1])
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  /** Troca a cor da cena com transição suave */
  mudarCor(hex: string, tom: number, duracao = 1.1) {
    const [r, g, b] = hexParaRgb(hex)
    gsap.killTweensOf([this.cor, this.tom])
    if (this.reduzido || duracao === 0) {
      Object.assign(this.cor, { r: r / 255, g: g / 255, b: b / 255 })
      this.tom.v = tom
      this.desenhar()
      return
    }
    const onUpdate = this.rodando ? undefined : () => this.desenhar()
    gsap.to(this.cor, { r: r / 255, g: g / 255, b: b / 255, duration: duracao, ease: 'power2.inOut', onUpdate })
    gsap.to(this.tom, { v: tom, duration: duracao, ease: 'power2.inOut' })
  }

  /** x, y entre -1 e 1 */
  moverMouse(x: number, y: number) {
    this.mouse.tx = x
    this.mouse.ty = -y
  }

  destruir() {
    this.parar()
    gsap.killTweensOf([this.cor, this.tom])
    this.ro.disconnect()
    this.io.disconnect()
    document.removeEventListener('visibilitychange', this.aoMudarAba)
    this.canvas.removeEventListener('webglcontextlost', this.aoPerderContexto)
  }
}
