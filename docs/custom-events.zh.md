---
title: 自定义事件
description: 用 a7s() 统计注册、下载等动作。
---

页面浏览会自动统计。其他想数的动作，起个名字发出去就行：

```js
a7s('signup');
a7s('download', { file: 'report-2026.pdf' });
```

在动作真正成功的地方发送：注册被服务器接受之后，而不是按钮被按下的时候。如果要在脚本加载之前调用，需要[脚本标签](/zh/docs/script)里的占位代码。

## 名称和属性

- 名称最长 64 个字符，超出的部分会被截掉。同一个动作在各处用同一个名称，而且不要随意改名：改了名就会从零开始计数。
- `pageview` 和 `revenue` 已被占用。付款请看[收入](/zh/docs/revenue)。
- 每个事件最多带 16 个属性。属性值可以是字符串、数字或布尔值，发送时转成文本，每个最长 256 个字符；其他类型的值会被忽略。
- 名称和属性里绝不要放个人信息：姓名、邮箱、手机号、账户 ID 都不行。A7s 不需要这些，[服务条款](/zh/terms)也不允许。

事件按名称计数，真人和 AI 分开统计；所有报表都可以按事件筛选。

## 示例

React 里的一个按钮：

```tsx
<button onClick={() => window.a7s?.('yearly_selected')}>按年付</button>
```

一个表单，在服务器接受之后才上报成功：

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/api/signup', { method: 'POST', body: new FormData(form) });
  if (response.ok) window.a7s?.('signup', { plan: form.elements.plan.value });
});
```

## 计费

自定义事件不计入套餐用量。一个工作区在每个自然月（UTC）里最多可以记录相当于每月浏览量额度十倍的自定义事件。超过之后，在下个月开始或升级到更大的方案提高上限之前，A7s 不再记录新的自定义事件；页面浏览和付款照常记录。见[套餐与限额](/zh/docs/plans-and-limits)。
