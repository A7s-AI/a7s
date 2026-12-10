---
title: Eventos personalizados
description: Conte cadastros, downloads e outras ações com a7s().
---

As visualizações de página são contadas automaticamente. Qualquer outra coisa que você queira contar, você nomeia e envia:

```js
a7s('signup');
a7s('download', { file: 'report-2026.pdf' });
```

Envie o evento no ponto em que a ação dá certo: depois que o cadastro foi aceito, não quando o botão foi clicado. Chamadas feitas antes de o script carregar precisam do stub descrito em [A tag de script](/pt/docs/script).

## Nomes e propriedades

- Um nome tem no máximo 64 caracteres; um nome mais longo é cortado. Use o mesmo nome para a mesma ação em todo lugar e não o mude: um evento renomeado começa uma contagem nova.
- `pageview` e `revenue` são reservados. Pagamentos passam por [Receita](/pt/docs/revenue).
- Um evento pode levar até 16 propriedades. Os valores podem ser strings, números ou booleanos; eles são enviados como texto de até 256 caracteres, e outros valores são descartados.
- Nunca coloque dados pessoais em um nome ou em uma propriedade: nada de nomes, endereços de e-mail, telefones ou IDs de conta. O A7s não precisa deles, e os [termos](/pt/terms) não permitem.

Os eventos são contados por nome, para pessoas e IA separadamente, e todo relatório pode ser filtrado por evento.

## Exemplos

Um botão em React:

```tsx
<button onClick={() => window.a7s?.('yearly_selected')}>Yearly</button>
```

Um formulário que só informa o sucesso depois que o servidor aceitou o envio:

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/api/signup', { method: 'POST', body: new FormData(form) });
  if (response.ok) window.a7s?.('signup', { plan: form.elements.plan.value });
});
```

## Cobrança

Eventos personalizados não contam para o seu plano. Em cada mês do calendário (UTC), um espaço de trabalho pode registrar em eventos personalizados até dez vezes a sua cota mensal de visualizações de página. Acima disso, o A7s não armazena mais eventos personalizados até o início do mês seguinte ou até um plano maior aumentar o limite; as visualizações de página e os pagamentos continuam sendo registrados. Veja [Planos e limites](/pt/docs/plans-and-limits).
