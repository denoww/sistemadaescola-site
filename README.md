# Site do Sistema da Escola

Página de apresentação do Sistema da Escola (marca Corpfy). É estática: não tem build e não carrega nada de fora (a Lato fica em `s/fontes/lato-400.woff2` e `lato-700.woff2`, com `preload` no `<head>`; aberta por `file://` o navegador bloqueia a fonte, então teste servindo a pasta com `python3 -m http.server`).

- Hoje: https://sistemadaescola.corpfy.com/
- Depois: https://sistemadaescola.com.br/
- Entrar no sistema: https://sistemadaescola.corpfy.com/logar (rota do Rails, não deste site)

## Como subir

1. Repositório `denoww/sistemadaescola-site`, GitHub Pages publicando a branch `main`, pasta raiz.
2. **Não criar o arquivo `CNAME`.** O host `sistemadaescola.corpfy.com` fica no CloudFront, que também serve o ERP. Todos os caminhos do site são **relativos** e os arquivos estáticos ficam em `s/`.
3. No CloudFront, mandar para a origem do GitHub Pages só estes caminhos (o resto, inclusive `/logar`, continua indo para o ERP):

   | Caminho | O que é |
   |---|---|
   | `/` e `/index.html` | página |
   | `/s/*` | CSS, `anim.js`, fontes (`s/fontes/*.woff2`), imagens, vídeo, favicon, manifest, og.png |
   | `/privacidade.html` | política de privacidade |
   | `/robots.txt` | robôs |
   | `/sitemap.xml` | sitemap |
   | `/404.html` | página de erro |
   | `/favicon.ico` | ícone pedido direto pelos navegadores |
   | `/llms.txt` | resumo para assistentes de IA |
   | `/7b3e9c1a4f6d24b8e0a5c7d9f1234567.txt` | chave do IndexNow |

4. **Não sobem** (estão no `.gitignore`): `propostas/` (material dos especialistas; a fonte da og está em `propostas/artista-3/fonte/og.html`), `prints/` (capturas de teste), `copy/`, `refs/`, `fotos/` (plano), `video_projeto/`, `molde.html` e `BRIEFING.md`.

## Pendências antes de ir ao ar

- **Bing:** o arquivo de verificação ficou fora do ar até haver o código (não se publica verificação falsa). Quando o Bing Webmaster der o código, copiar `BingSiteAuth.xml.modelo` para `BingSiteAuth.xml`, trocar `TROCAR-PELO-CODIGO-DO-BING-WEBMASTER` e acrescentar `/BingSiteAuth.xml` na tabela de caminhos do CloudFront acima.
- **GA4:** não há medição no ar (e o HTML publicado não leva comentário de trabalho). Quando houver o ID, colar no `<head>` do `index.html`, antes do `anim.js`:
  ```html
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-XXXXXXXXXX');</script>
  ```
- **Política de privacidade:** `privacidade.html` diz que o site não usa cookies nem medição. Ligou o GA4? Mude a política no mesmo commit.
- **Vídeo:** os arquivos chegaram (17/12). O HTML traz só o MP4 16:9, sem poster e com `preload="none"`; o `anim.js` confere com `HEAD` só o arquivo que vai tocar (o 9:16 no celular até 600 px), põe a capa certa (`capa-16x9.jpg`/`capa-9x16.jpg`, que são o quadro final do vídeo, sem legenda) e só mostra os controles nativos depois do primeiro toque. A legenda já vem queimada no MP4, então a faixa `legendas.vtt` **não** tem `default` (senão aparece legenda dupla); ela fica no botão de legendas para quem quiser. Sem o MP4, a capa azul mostra "Vídeo em produção".
- **Textos que esperam o produto:** recados com "Estou ciente" e "Lembrar quem falta", faltas seguidas para a equipe e matrícula pelo celular com contrato e autorizações assinados já estão escritos em `pendentes_mvp.md`, bloco por bloco, com o lugar exato e a condição para ligar. Nada disso vai ao `index.html` antes de o recurso estar funcionando. O arquivo não é linkado nem entra no sitemap.
- Depois do deploy, conferir a prévia do link no depurador do Facebook e do LinkedIn.

## Animações (`s/anim.js`)

JS puro, sem biblioteca. Só `transform` e `opacity`; cada cena pausa fora da tela; com "reduzir movimento" (ou sem JS) a página mostra o estado final de cada cena, que é o HTML como está escrito.

| Cena | Onde | O que faz |
|---|---|---|
| A1 | `#a1`, topo | loop de ~12 s: rosto reconhecido → contador sobe → passagem na lista → chamada se monta → aviso no celular. Os botões "Toque num aluno" disparam a cena com aquele aluno (demo viva) |
| A2 | `#a2`, notas | 6,6 e 8,0 → 7,3 com números rolando e o selo "Precisa de 7,3 na recuperação" |
| A3 | `#a3`, simulado | cartão lido linha a linha: certa, errada e "Confira" na questão 7 |
| A4 | `#a4`, pastas | arquivos soltos entram numa janela só |
| A6 | `#a6`, saída | secretaria libera o Pedro; aviso de responsável restrito na Lívia |
| A5 | `.rv` e `.fases` | entradas ao rolar e a linha do tempo que acende |

Classes: `.ap` aparece durante a cena (visível no estado final), `.tr` passa pela cena (escondido no estado final). O JS põe `.armado` na cena e liga `.on`.

## Fotos (quando o outro time entregar)

Plano em `fotos/PLANO.md`. Ainda não há foto na página. Quando existirem `fotos/DISTRIBUICAO.md` e `s/img/fotos/`, aplicar assim (o CSS já tem as classes):

- Foto ao lado de texto: `<figure class="foto"><picture><source srcset="s/img/fotos/<id>.webp" type="image/webp"><img src="s/img/fotos/<id>.jpg" width=".." height=".." loading="lazy" alt=".."></picture></figure>`.
- Faixa larga entre seções (`portao-manha`): `<section class="foto-faixa"><figure class="foto">…</figure></section>` entre `#pastas`/`#papeis` e `#portao`.
- Fundo do CTA final (`chamada-final`): dentro de `#fim`, `<div class="fundo-foto" aria-hidden="true"><img src="s/img/fotos/chamada-final.jpg" alt="" loading="lazy"></div>` (o véu azul de 80% já está no CSS).
- Lugares do plano → seções desta página: `sala-professora` em `#dia` ou `#pastas`; `familia-celular` em `#familia` (no lugar do print do app); `saida-avo` em `#privacidade` (no lugar da ilustração); `medio-patio` em `#troca` (no lugar da ilustração); `infantil-turma` em `#perguntas`; `og` não muda a `og.png` sem regerar a fonte.
- Foto nunca no topo (a animação fica). Nunca duas faixas seguidas.

## No dia do sistemadaescola.com.br

Trocar `https://sistemadaescola.corpfy.com/` por `https://sistemadaescola.com.br/` em:

- `index.html`: `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image` e o JSON-LD (`url`, `@id`, `logo`). Os links de "Entrar" (`/logar`) só mudam se o login também mudar de host.
- `sitemap.xml` (`<loc>`) e `robots.txt` (`Sitemap:`).
- `404.html` (link "Ir para o início"), `privacidade.html` (canonical) e `llms.txt`.
- `s/og.png` e `s/og.jpg`: o endereço está escrito dentro da imagem. Fonte: `propostas/og/og-foto.html` (foto do topo, logo e título); regerar com `node propostas/og/regerar.js <porta>` servindo a raiz do site com `python3 -m http.server`.

## Regras que o site segue

- Marca v2.0: azul-marinho `#011F42` como base; amarelo `#FFB000` só em destaque pequeno (botão, selo, marcador), sempre com texto azul em cima; Lato 400 e 700; logo só pelo SVG do kit (`s/img/logo-negativa.svg`, mínimo de 160 px de largura).
- Toda tela é do "Colégio Exemplo", com nomes inventados, e leva o aviso de exemplo.
- Tom (Rodrigo, 17/12): não agir como iniciante. Sem selos de estágio, sem data de início, sem escassez; a oferta é "Implantação acompanhada". Recurso que ainda não existe é omitido ou descrito sem dizer que já roda em colégios. Ver o topo do `BRIEFING.md`.
- Textos, FAQ e SEO vêm de `copy/COPY_FINAL.md`. O FAQ visível e o JSON-LD `FAQPage` têm o mesmo texto, palavra por palavra.
