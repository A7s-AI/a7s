---
title: Feedback e suporte
description: Onde relatar bugs, sugerir recursos, melhorar a documentação e falar conosco por e-mail.
---

A documentação oficial do A7s (nos 8 idiomas) e o rastreador público de issues ficam em um repositório público no GitHub: [github.com/A7s-AI/a7s](https://github.com/A7s-AI/a7s).

Para bugs do produto, sugestões de recursos e melhorias na documentação, o GitHub é o caminho mais rápido — todos podem pesquisar discussões existentes e acompanhar o andamento. Para assuntos privados de conta, cobrança ou segurança, envie um e-mail.

| O que você precisa | Onde ir |
| --- | --- |
| Relatar um bug no painel, script, API ou MCP | [Abrir um relato de bug](https://github.com/A7s-AI/a7s/issues/new?template=01-bug-report.yml) |
| Sugerir um novo recurso, integração ou ferramenta MCP | [Enviar sugestão de recurso](https://github.com/A7s-AI/a7s/issues/new?template=02-feature-request.yml) |
| Corrigir textos, adicionar capturas/vídeos ou melhorar traduções | [Abrir issue de documentação](https://github.com/A7s-AI/a7s/issues/new?template=03-documentation.yml) ou enviar um pull request |
| Conta, cobrança, reembolso, privacidade ou segurança | Enviar e-mail para [support@a7s.ai](mailto:support@a7s.ai) |

## Relatar bugs e sugerir recursos no GitHub

Comece pela [seleção de modelos de issue](https://github.com/A7s-AI/a7s/issues/new/choose) ou pesquise antes as [issues existentes](https://github.com/A7s-AI/a7s/issues). Você pode escrever em **inglês** ou **chinês**.

- **Relatos de bugs**: clicar em **Relatar bug** em qualquer página de `a7s.ai` preenche automaticamente a versão em produção. Se você abrir uma issue diretamente no GitHub deixando a versão em branco, nossa automação preenche o campo a partir de [`https://a7s.ai/api/version`](https://a7s.ai/api/version). Incluir passos para reproduzir, a área afetada e seu navegador ou cliente de agente de IA acelera a correção.
- **Sugestões de recursos**: conte o que você quer medir ou automatizar — por exemplo, um novo conector de pagamento, guia de migração, recorte de relatório ou ferramenta MCP.

## Melhorar esta documentação no GitHub

Cada página de `a7s.ai/pt/docs` — incluindo seu endpoint `.md` para agentes, capturas de tela e vídeos demonstrativos — é sincronizada diretamente da pasta [`docs/`](https://github.com/A7s-AI/a7s/tree/main/docs) de `A7s-AI/a7s`.

- Clique em **Editar no GitHub** no topo ou no rodapé de qualquer página para abrir exatamente o arquivo no idioma atual (`docs/<slug>.md` em inglês, `docs/<slug>.pt.md` em português).
- Imagens (`.png`, `.jpg`, `.webp`, `.gif`, `.svg`, `.avif`) e vídeos curtos (`.mp4`, `.webm`, até 50 MB) ficam em `docs/media/` e são referenciados por caminhos relativos.
- Antes de abrir um pull request, você pode executar `node scripts/validate-docs.mjs` localmente. As regras completas estão em [CONTRIBUTING.md](https://github.com/A7s-AI/a7s/blob/main/CONTRIBUTING.md).

## Histórico de versões e versão em produção

- **Notas de lançamento**: [CHANGELOG.md](https://github.com/A7s-AI/a7s/blob/main/CHANGELOG.md) registra todas as versões públicas.
- **Endpoint de versão**: [`https://a7s.ai/api/version`](https://a7s.ai/api/version) retorna a versão implantada no momento sem exigir autenticação.

## Suporte por e-mail e segurança

Escreva para [support@a7s.ai](mailto:support@a7s.ai) para assuntos privados:

- Dúvidas de cobrança, faturas e reembolso integral do primeiro pagamento em até 14 dias (veja [Planos e limites](/pt/docs/plans-and-limits))
- Transferência de workspace, recuperação de conta ou pedidos de exclusão de dados
- Vulnerabilidades de segurança ou qualquer tema com dados confidenciais

> **Não exponha segredos em issues públicas:** nunca cole chaves secretas de servidor (`a7s_sk_...`), chaves de API de workspace (`a7s_...`), tokens OAuth, segredos de assinatura de webhook ou tokens privados de links compartilhados (`#auth=a7s_share_...`) em issues ou pull requests no GitHub.
