# Como colocar as imagens e vídeos no site

O site já funciona sem nenhuma imagem: no lugar de cada foto aparece um desenho provisório.
Quando a foto chega, ela substitui o desenho sozinha. Não precisa mexer no código.

## Passo a passo

1. **Você (Wellyson):** salve o que gerar no Gemini em
   `Documentos\Sites\cafe-cabral\assinatura\brutos\`, com o nome exato da lista abaixo
   (ex.: `01-cena.png`). Pode ser .png, .jpg ou .webp.
2. **Claude:** recorta o fundo quando precisa (cenas, pacotes, grãos e notas de sabor),
   e roda `npm run otimizar` dentro de `assinatura\site`. O script cria versões leves
   (WebP e AVIF em vários tamanhos) em `assinatura\site\public\assets\`.
3. Com o site aberto em modo de desenvolvimento, a página recarrega sozinha quando um
   arquivo entra em `public\assets\`.

Importante: o site publicado só "enxerga" as imagens que existiam quando ele foi gerado.
Depois de colocar imagens novas, rode `npm run build` de novo antes de publicar.

Atalho: se um arquivo já estiver pronto e leve, pode ir direto para `public\assets\` com o mesmo nome.

Depois dos recortes feitos, troque `IMAGENS_RECORTADAS` para `true` em `src\data\assets.ts`
(enquanto for `false`, o site suaviza as bordas das imagens com fundo liso).

No modo de desenvolvimento, cada desenho provisório mostra no canto o nome do arquivo que está faltando.
Isso não aparece no site publicado.

## Lista de nomes

| Onde aparece | Arquivos |
|---|---|
| Logo (cabeçalho, abertura, rodapé) | `logo.svg` ou `logo.png` (fundo transparente) |
| Vitrine: pacote com grãos explodindo | `01-cena` … `06-cena` |
| Ficha do café e grade "A seleção" | `01-pacote` … `06-pacote` |
| Vitrine: grãos flutuando | `grao-clara-1` a `-3`, `grao-media-1` a `-3`, `grao-escura-1` a `-3` (se faltar a 2 ou a 3, usa a 1) |
| Reserva (ainda não usados na tela) | `grao-verde`, `cereja-cafe` |
| Vitrine: notas de sabor flutuando | `ing-01-mel`, `ing-01-pessego`, `ing-02-castanha`, `ing-02-chocolate`, `ing-03-framboesa`, `ing-03-chocolate`, `ing-04-noz`, `ing-04-cacau`, `ing-05-folha`, `ing-05-laranja`, `ing-06-rapadura`, `ing-06-canela` |
| Fundo da vitrine se o aparelho não tiver WebGL | `01-fundo` … `06-fundo` |
| Loja | `prod-moedor`, `prod-moka`, `prod-v60`, `prod-prensa`, `prod-chaleira`, `prod-balanca`, `prod-filtros`, `prod-xicara` |
| Loja: destaque do kit | `prod-kit` |
| Como funciona | `amb-coado` (passo 1), `amb-moendo` (passo 2), `amb-caixa` (passo 3) |
| Sobre a Cabral | `amb-casario`, `amb-moka`, `amb-fazenda` |
| Faixa do rodapé | `amb-graos` |
| Abertura (vídeo) | `video-abertura-16x9.mp4` (computador), `video-abertura-9x16.mp4` (celular) |

| Como funciona, passo 2 (vídeo em loop) | `video-moedor.mp4` + `video-moedor-poster.jpg` (sem o vídeo, mostra `amb-moendo`) |
| Planos, ao lado de "Monte a sua assinatura" | `video-pacote.mp4` + `video-pacote-poster.jpg` (sem o vídeo, o bloco some) |

Os vídeos em loop são preparados à mão com ffmpeg: sem áudio, 24 qps, e o fim se mistura com o começo (1 s) para o loop não dar pulo.

## Onde editar textos e preços

| O quê | Arquivo |
|---|---|
| Número do WhatsApp (vazio por enquanto) e selo "valores de exemplo" | `src\data\contato.ts` |
| Os 6 cafés (nome, origem, torra, notas, cor, texto) | `src\data\cafes.ts` |
| Planos, moagens e frequências | `src\data\planos.ts` |
| Produtos da loja e o kit | `src\data\produtos.ts` |
| Perguntas frequentes | `src\data\faq.ts` |
