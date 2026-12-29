---
title: Carregar o A7s do seu próprio domínio
description: Sirva o script e receba os eventos em um endereço seu, com um registro DNS e sem servidor.
---

Algumas redes não alcançam `a7s.ai`. Os visitantes que estão nelas abrem o seu site, mas o A7s não fica sabendo. Com um endereço seu, como `s.example.com`, o script e os eventos passam pelo seu domínio, então quem consegue abrir o seu site pode ser contado. O A7s cuida do endereço e do certificado. Você adiciona um registro DNS.

## Isto ou um proxy

|  | Domínio próprio (esta página) | [Seu próprio proxy](/pt/docs/script) |
| --- | --- | --- |
| O que você configura | Um registro CNAME | Uma rota no servidor, Worker ou framework, e um token |
| Endereço | Um subdomínio, como `s.example.com` | Caminhos do seu site, como `example.com/js/…` |
| Quem mantém | O A7s | Você |
| Escolha quando | Quiser que funcione sem manutenção. Serve para a maioria dos sites | Não puder adicionar registros DNS, ou as requisições precisarem ficar no mesmo host |

Você precisa de um dos dois, não de ambos. Se os seus eventos já passam por um proxy, deixe como está.

## Configurar

1. Abra **Configurações → Carregar o A7s do seu próprio domínio**. O endereço já vem como `s.` e o seu domínio. Mude a primeira parte se já usa esse nome.
2. Clique em **Configurar** e copie o registro mostrado para o seu provedor de DNS.
3. Deixe a página aberta ou volte depois. Ela verifica sozinha, obtém o certificado e avisa quando o endereço está pronto. Costuma levar alguns minutos depois que o registro fica visível.
4. Troque a tag de script do seu site pela nova.

## Adicionar o registro DNS

O registro é igual em todo lugar: tipo `CNAME`, nome `s`, valor `cname.a7s.ai`. Só mudam os nomes dos campos.

| Provedor | Onde | Campo do nome | Campo do valor |
| --- | --- | --- | --- |
| Cloudflare | DNS → Registros → Adicionar registro | Nome: `s` | Destino: `cname.a7s.ai`, status do proxy **Com proxy** (nuvem laranja) |
| GoDaddy | Domínio → DNS → Adicionar novo registro | Nome: `s` | Valor: `cname.a7s.ai` |
| Registro.br | Domínio → DNS → Editar zona | Nome: `s` | Dados: `cname.a7s.ai` |
| Namecheap | Domain List → Manage → Advanced DNS | Host: `s` | Target: `cname.a7s.ai` |
| Amazon Route 53 | Zonas hospedadas → Criar registro | Nome do registro: `s` | Valor: `cname.a7s.ai` |

Digite só `s` como nome, não o endereço completo: a maioria dos provedores acrescenta o seu domínio. Esse nome não pode ter outro registro. Se `s` já estiver em uso, escolha outra primeira parte no A7s.

## Trocar a tag

Quando o endereço está pronto, as páginas **Configurações** e **Instalação**, os prompts para agentes de código e o servidor MCP mostram a tag com o seu endereço:

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://s.example.com/js/a7s-privacy.js" onerror="…"></script>
```

**Não adicione o atributo `integrity` a esta tag.** Ele faz o navegador comparar o arquivo com um hash fixo, então, depois da nossa próxima atualização, o navegador recusaria o script e os dados parariam de chegar.

Copie a tag das configurações, porque a parte `onerror` é maior do que aqui. Se o seu endereço não responder, essa parte carrega o script de `a7s.ai`. A visita é contada uma única vez. A tag antiga continua funcionando, então não há pressa e nenhum dado se perde. No [snippet do WordPress](/pt/docs/wordpress), troque `https://a7s.ai` no endereço do script pelo seu. Se o site envia uma Content-Security-Policy, permita o seu endereço em `script-src` e `connect-src`.

Em JSX (React, Next.js), deixe de fora o atributo `onerror`. Ele só carrega o script de `a7s.ai` quando o endereço próprio do site não responde.

## Quando algo dá errado

| As configurações dizem | O que fazer |
| --- | --- |
| Ainda não vemos o registro DNS | Compare tipo, nome e valor. Alguns provedores levam horas. |
| O seu domínio não permite o certificado | Registros CAA limitam quem pode emitir certificados. Adicione um com a tag `issue` para cada um destes valores, ou exclua os registros CAA: `letsencrypt.org`, `pki.goog; cansignhttpexchanges=yes`, `ssl.com`. |
| A proteção do seu domínio está bloqueando visitantes | Desative o modo Under Attack no Cloudflare ou adicione uma regra de configuração para o endereço com o nível de segurança **Essentially Off**. Veja também regras de firewall, de bots e de limite de requisições. |
| Outra coisa responde | O nome ainda aponta para outro servidor. Troque esse registro ou escolha outro nome. |

## Remover

1. Na tag do seu site, troque o seu endereço por `a7s.ai` e publique.
2. Clique em **Remover endereço** nas configurações e confirme. As páginas que ainda carregam dele param de enviar dados.
3. Exclua o registro DNS.

## Bom saber

- O endereço precisa ser um subdomínio do domínio do site. O próprio domínio, `www` e endereços que o site usa são recusados, porque o registro tiraria o site do ar.
- Sites do mesmo workspace com o mesmo domínio podem compartilhar um endereço. Workspaces diferentes, não.
- Um endereço sem o registro DNS é removido após 7 dias. Você pode configurá-lo de novo.
- O A7s continua verificando o endereço. Se ele parar, o painel e as configurações avisam, e novos códigos de instalação usam `a7s.ai` até ele voltar.
- Bloqueadores de conteúdo também podem bloquear por caminho. Este recurso é para redes que não alcançam `a7s.ai`.
