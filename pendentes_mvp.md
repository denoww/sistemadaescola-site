# Textos prontos que esperam o produto (fora do ar)

Este arquivo não é linkado pela página e não entra no `sitemap.xml`. Cada bloco só vai para o `index.html` (e, quando
indicado, para o JSON-LD `FAQPage` e o `llms.txt`) **quando o recurso estiver funcionando**: o site descreve o que o
sistema faz, nunca o que vai fazer. Regras do topo do `BRIEFING.md` valem para todos (sem data, sem "em breve", sem preço).
Ao ligar um bloco, apague-o daqui no mesmo commit e rode `touch.js`/`iphone.js` nas 4 larguras, claro e escuro.

---

## R — Recados com "Estou ciente" e "Lembrar quem falta"

**Liga quando:** a aba Recados da tela Famílias estiver no ar, com o envio pelo WhatsApp e o botão "Estou ciente"
aprovados.

### R1. `#pastas` › "Ver as outras frentes" › card Recados (substitui o `<p>` atual)
```html
<li><h3>Recados</h3><p>A secretaria escreve para uma turma ou para a família de um aluno. O recado chega no WhatsApp dos responsáveis, com o botão “Estou ciente”. Na tela, quem já leu, quem falta e um botão para lembrar só quem falta.</p></li>
```

### R2. `#papeis` › Secretaria (substitui o `<p>` atual)
```html
<li><h3>Secretaria</h3><p>Para de passar chamada a limpo e de fazer média na calculadora. Manda o recado da turma e sabe quem leu, sem grupo de WhatsApp e sem bilhete na agenda.</p></li>
```

### R3. `#perguntas` — pergunta nova (antes de "Dá para ver o sistema funcionando antes de decidir?"). Repetir palavra por palavra no JSON-LD `FAQPage`.
```html
<details><summary>Como a família fica sabendo dos recados?</summary><p>Pelo WhatsApp, com o nome do colégio e o botão “Estou ciente”. A secretaria vê quem confirmou e lembra só quem falta. Recado nunca fala de mensalidade: assunto financeiro fica só com quem cuida do financeiro.</p></details>
```
```json
{"@type": "Question", "name": "Como a família fica sabendo dos recados?", "acceptedAnswer": {"@type": "Answer", "text": "Pelo WhatsApp, com o nome do colégio e o botão “Estou ciente”. A secretaria vê quem confirmou e lembra só quem falta. Recado nunca fala de mensalidade: assunto financeiro fica só com quem cuida do financeiro."}}
```

### R4. `#dia` › linha "Recado", coluna "com": tirar o fim ", na ordem combinada de implantação".

---

## F — Faltas seguidas visíveis para a equipe

**Liga quando:** o alerta de 3 faltas conferidas seguidas estiver no ar (junto da chamada conferida).

### F1. `#papeis` › Direção (substitui o `<p>` atual)
```html
<li><h3>Direção</h3><p>Sabe quem está no colégio agora, sem ligar para ninguém. Vê o mês inteiro sem pedir planilha, e quem acumulou faltas seguidas aparece antes de virar problema.</p></li>
```

### F2. `#portao` › lista "Ver tudo que o portão faz" — item novo no fim
```html
<li>Aluno com três faltas seguidas aparece para a secretaria e para a direção. Só conta falta conferida pela escola, e a família não recebe rótulo nenhum.</li>
```

---

## M — Matrícula pelo celular, com contrato e autorizações assinados

**Liga quando:** a matrícula nova pelo link (1/3 Dados · 2/3 Documentos · 3/3 Revisão → assinatura eletrônica → Alunos ›
Matrículas com "Efetivar") estiver aprovada no colégio de exemplo. "Muda de ideia pelo app" espera também a ficha digital de quem
já é aluno.

### M1. `#pastas` › lista visível de frentes — card novo entre "App da escola" e "Reunião online"
```html
<li class="rv"><h3>Matrícula pelo celular</h3><p>A família preenche os dados do aluno e dos responsáveis, envia os documentos e assina o contrato e a ficha de autorizações pelo celular, sem ir ao colégio. A secretaria acompanha quem já assinou e quem falta, turma por turma.</p></li>
```
⚠️ A lista visível passa de 4 para 5 cards: conferir o carrossel `.frentes-bloco > .frentes` no celular (touch.js).

### M2. `#troca` › linha do tempo
- **Antes das aulas:** não muda (as fichas de quem já é aluno continuam em papel na virada).
- **1º semestre:** acrescentar no fim "… e matrícula pelo celular com contrato assinado digitalmente."
- **Depois:** trocar o fim "financeiro e rematrícula." por "financeiro e rematrícula de todo o colégio pelo celular." (só quando a rematrícula em lote existir).

### M3. `#perguntas` — pergunta nova. Repetir no JSON-LD `FAQPage`.
```html
<details><summary>A família precisa ir ao colégio para assinar a matrícula?</summary><p>Não. O responsável recebe o pedido no celular, confere os dados, marca uma a uma as autorizações (rosto, saída, quem busca) e assina eletronicamente. Cada assinatura fica registrada, com data, hora e a versão do texto aceito. Quem preferir o papel assina na secretaria, e o sistema guarda do mesmo jeito.</p></details>
```

### M4. Imagens (só de telas nossas, quando o passo estiver construído)
`s/img/telas/app-familia-matricula.jpg` (passo 3/3 Revisão, sem valor de mensalidade na tela) e
`s/img/telas/erp-matriculas-turma.jpg` ("18 de 24 assinadas", status por aluno, "Reenviar"); "Colégio Exemplo", nomes
inventados e o aviso de exemplo.

### M5. `llms.txt` › "Outras frentes": acrescentar "matrícula pelo celular com contrato e autorizações assinados eletronicamente".
