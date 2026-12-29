# NEWS — Decisões de Design e Evolução Metodológica

> Entrada mais recente no topo.
> **Convenção de timestamp**: Todas as datas em cabeçalhos (## YYYY-MM-DD HH:MM) e no campo Data/Hora dos metadados DEVEM incluir hora e minuto no fuso local. Nunca use datas isoladas.

## 2026-12-29 17:47 — Proposta de redesign e correções de segurança

- **Design**: abas substituídas por página única com navegação fixa; gráfico interativo dos 172 planos de governo; busca e filtro de publicações com estado na URL; CSS e JS compartilhados entre PT e EN (`assets/site.css`, `assets/site.js`).
- **Segurança**: Content-Security-Policy sem código inline; arquivos internos fora do site publicado (`_config.yml`); Lattes em HTTPS.
- **Correções de conteúdo**: removidos prenomes de coautores e vínculo com o Essex Summer School que não constam do Lattes; descrição do método da nota técnica ajustada ao relatório.

**Metadados de Execução**:
- **Data/Hora**: 2026-12-29 17:47 (Horário Local)
- **Agente**: Claude / Opus 5.6 / Claude Code
- **Mensagem do Commit**: "Proposta de redesign interativo e correções de segurança"
- **Arquivos afetados**: index.html, en/index.html, assets/site.css, assets/site.js, assets/font/, _config.yml, MANUTENCAO.md

