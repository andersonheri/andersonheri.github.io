# NEWS — Decisões de Design e Evolução Metodológica

> Entrada mais recente no topo.
> **Convenção de timestamp**: Todas as datas em cabeçalhos (## YYYY-MM-DD HH:MM) e no campo Data/Hora dos metadados DEVEM incluir hora e minuto no fuso local. Nunca use datas isoladas.

## 2026-12-29 18:20 — Pvalooza na seção de ensino

- **Ensino**: a pedido do autor, o curso Análise de Conteúdo Automatizada em R (Festival de Métodos Pvalooza, 15 a 19 de fevereiro de 2027) entra em PT, EN e na docência dos dois CVs.

**Metadados de Execução**:
- **Data/Hora**: 2026-12-29 18:20 (Horário Local)
- **Agente**: Claude / Opus 5.6 / Claude Code
- **Mensagem do Commit**: "Inclui o Pvalooza na seção de ensino e nos CVs"
- **Arquivos afetados**: index.html, en/index.html, assets/cv_pt.tex, assets/cv_pt.pdf, assets/cv_en.tex, assets/cv_en.pdf

## 2026-12-29 18:17 — Turmas do Pvalooza selecionadas

- **Destaques**: a pedido do autor, o texto do Pvalooza (PT e EN) informa que as turmas da manhã e da noite já foram selecionadas, conforme a lista no site do curso.

**Metadados de Execução**:
- **Data/Hora**: 2026-12-29 18:17 (Horário Local)
- **Agente**: Claude / Opus 5.6 / Claude Code
- **Mensagem do Commit**: "Informa que as turmas do Pvalooza foram selecionadas"
- **Arquivos afetados**: index.html, en/index.html

## 2026-12-29 18:15 — Festival Pvalooza nos destaques

- **Destaques**: a pedido do autor, o Festival de Métodos Pvalooza entra em PT e EN como segundo destaque maior, com um print do site do curso. Os dados vêm de `ahenriquecp.com/pvalooza/`.
- **Manutenção**: `MANUTENCAO.md` explica o destaque com imagem.

**Metadados de Execução**:
- **Data/Hora**: 2026-12-29 18:15 (Horário Local)
- **Agente**: Claude / Opus 5.6 / Claude Code
- **Mensagem do Commit**: "Inclui o Festival Pvalooza nos destaques"
- **Arquivos afetados**: index.html, en/index.html, assets/site.css, assets/pvalooza.webp, MANUTENCAO.md

## 2026-12-29 18:13 — Design claro com vários destaques

- **Design**: o autor escolheu a opção A (Clara), que substitui a Frase em PT e EN: fundo claro, fonte Instrument Sans e cor concentrada no gráfico. A página 404 acompanha.
- **Destaques**: a seção passa a ter um item principal (planos de governo) e três menores: Manual de Sobrevivência, pacote acR e artigo na RBCS.
- **Gráfico**: o texto agora explica o que significa cada cor dos pontos.
- **Manutenção**: `MANUTENCAO.md` explica como trocar os destaques; `_config.yml` deixa a fonte anterior fora do site.

**Metadados de Execução**:
- **Data/Hora**: 2026-12-29 18:13 (Horário Local)
- **Agente**: Claude / Opus 5.6 / Claude Code
- **Mensagem do Commit**: "Aplica o design claro com vários destaques"
- **Arquivos afetados**: index.html, en/index.html, 404.html, assets/site.css, assets/font/instrument-sans.woff2, assets/font/OFL-instrument-sans.txt, _config.yml, MANUTENCAO.md

## 2026-12-29 18:09 — Destaque separado da abertura

- **Estrutura**: a pedido do autor, os planos de governo deixam de ser a abertura e viram o primeiro item da seção "Destaque", que pode ser trocada ou receber outros itens. A abertura passa a apresentar o autor, com foto (PT e EN).
- **Manutenção**: `MANUTENCAO.md` explica como trocar o destaque; o `site.js` funciona sem os planos na página.
- **Correção**: o botão de tema escuro mostra quando está ligado.

**Metadados de Execução**:
- **Data/Hora**: 2026-12-29 18:09 (Horário Local)
- **Agente**: Claude / Opus 5.6 / Claude Code
- **Mensagem do Commit**: "Separa o destaque da abertura do site"
- **Arquivos afetados**: index.html, en/index.html, assets/site.css, assets/site.js, MANUTENCAO.md

## 2026-12-29 18:06 — Abertura em primeira pessoa

- **Abertura**: a pedido do autor, sai "Anderson Henrique estuda..."; o título passa a ser só o nome, seguido da apresentação em primeira pessoa (PT e EN).

**Metadados de Execução**:
- **Data/Hora**: 2026-12-29 18:06 (Horário Local)
- **Agente**: Claude / Opus 5.6 / Claude Code
- **Mensagem do Commit**: "Abertura do site em primeira pessoa"
- **Arquivos afetados**: index.html, en/index.html, assets/site.css

## 2026-12-29 18:04 — Design "Frase" adotado no site (PT e EN)

- **Design**: escolhido pelo autor entre três alternativas. A abertura é uma frase sobre os 172 planos de governo que o visitante altera por região e critério; substitui o painel de botões da proposta anterior.
- **Aparência**: verde-escuro e verde-claro, fonte Figtree (local); página 404 e ícone nas mesmas cores. A Public Sans fica no repositório, sem uso e fora do site publicado.
- **Conteúdo**: seção "Sobre", com a foto, sobe para logo depois da abertura; "Novidades" vem depois das publicações. Workshop do SICSS-Brazil (julho de 2026) passa para o passado.

**Metadados de Execução**:
- **Data/Hora**: 2026-12-29 18:04 (Horário Local)
- **Agente**: Claude / Opus 5.6 / Claude Code
- **Mensagem do Commit**: "Adota o design Frase no site PT e EN"
- **Arquivos afetados**: index.html, en/index.html, 404.html, assets/site.css, assets/site.js, assets/font/figtree.woff2, assets/font/OFL-figtree.txt, _config.yml

## 2026-12-29 17:53 — Correção de vínculos e competências nos CVs

- **Vínculos**: anos de entrada confirmados pelo autor: INCT-QualiGov 2025, Polikt 2023, CPL 2022 (REPSAL 2026 e UFPE 2013 mantidos).
- **Software**: removidos Stata, NVivo e QGIS; mantidos R, SPSS e LaTeX.
- **Layout**: links longos quebram dentro da margem (o do workshop saía da página) e datas não se partem em duas linhas; o fio dos títulos não corta mais as letras nem deixa título solto no fim da página.
- **Confirmados sem alteração**: inglês fluente; livro da Routledge (2026, p. 59–91).

**Metadados de Execução**:
- **Data/Hora**: 2026-12-29 17:53 (Horário Local)
- **Agente**: Claude / Opus 5.6 / Claude Code
- **Mensagem do Commit**: "Corrige anos de vínculos e softwares nos CVs"
- **Arquivos afetados**: assets/cv_pt.tex, assets/cv_en.tex, assets/cv_pt.pdf, assets/cv_en.pdf

## 2026-12-29 17:47 — Proposta de redesign e correções de segurança

- **Design**: abas substituídas por página única com navegação fixa; gráfico interativo dos 172 planos de governo; busca e filtro de publicações com estado na URL; CSS e JS compartilhados entre PT e EN (`assets/site.css`, `assets/site.js`).
- **Segurança**: Content-Security-Policy sem código inline; arquivos internos fora do site publicado (`_config.yml`); Lattes em HTTPS.
- **Correções de conteúdo**: removidos prenomes de coautores e vínculo com o Essex Summer School que não constam do Lattes; descrição do método da nota técnica ajustada ao relatório.

**Metadados de Execução**:
- **Data/Hora**: 2026-12-29 17:47 (Horário Local)
- **Agente**: Claude / Opus 5.6 / Claude Code
- **Mensagem do Commit**: "Proposta de redesign interativo e correções de segurança"
- **Arquivos afetados**: index.html, en/index.html, assets/site.css, assets/site.js, assets/font/, _config.yml, MANUTENCAO.md

