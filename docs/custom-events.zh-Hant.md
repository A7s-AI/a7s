---
title: 自訂事件
description: 用 a7s() 統計註冊、下載等動作。
---

頁面瀏覽會自動統計。其他想數的動作，起個名字發出去就行：

```js
a7s('signup');
a7s('download', { file: 'report-2026.pdf' });
```

在動作真正成功的地方傳送：註冊被伺服器接受之後，而不是按鈕被按下的時候。如果要在指令碼載入之前呼叫，需要[指令碼標籤](/zh-Hant/docs/script)裡的佔位程式碼。

## 名稱和屬性

- 名稱最長 64 個字元，超出的部分會被截掉。同一個動作在各處用同一個名稱，而且不要隨意改名：改了名就會從零開始計數。
- `pageview` 和 `revenue` 已被佔用。付款請看[收入](/zh-Hant/docs/revenue)。
- 每個事件最多帶 16 個屬性。屬性值可以是字串、數字或布林值，傳送時轉成文字，每個最長 256 個字元；其他型別的值會被忽略。
- 名稱和屬性裡絕不要放個人資訊：姓名、電子郵件、手機號、帳戶 ID 都不行。A7s 不需要這些，[服務條款](/zh-Hant/terms)也不允許。

事件按名稱計數，真人和 AI 分開統計；所有報表都可以按事件篩選。

## 示例

React 裡的一個按鈕：

```tsx
<button onClick={() => window.a7s?.('yearly_selected')}>按年付</button>
```

一個表單，在伺服器接受之後才上報成功：

```js
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const response = await fetch('/api/signup', { method: 'POST', body: new FormData(form) });
  if (response.ok) window.a7s?.('signup', { plan: form.elements.plan.value });
});
```

## 計費

自訂事件不計入方案用量。一個工作區在每個自然月（UTC）裡最多可以記錄相當於每月瀏覽量額度十倍的自訂事件。超過之後，在下個月開始或升級到更大的方案提高上限之前，A7s 不再記錄新的自訂事件；頁面瀏覽和付款照常記錄。見[方案與限額](/zh-Hant/docs/plans-and-limits)。
