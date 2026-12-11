---
title: 指令碼標籤
description: 不到 2 KB 的 A7s 指令碼做什麼、支援哪些屬性，以及 a7s() 函式說明。
---

```html
<script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
<script defer data-site="SITE_KEY" src="https://a7s.ai/js/a7s.js"></script>
```

第二行是指令碼標籤（gzip 壓縮後不到 2 KB），放進每個需要統計頁面的 `<head>` 裡。有了 `defer`，瀏覽器會先渲染頁面。第一行是可選的佔位程式碼：你的程式碼在指令碼載入之前呼叫的 `a7s()` 會先存起來，指令碼載入後在第一次頁面瀏覽之後把它們發出去。

## 它做什麼

- 頁面載入時傳送一次頁面瀏覽；之後每當路徑透過瀏覽器的 History API 改變（單頁應用就是這樣切換頁面的），再傳送一次。同一路徑下只改查詢引數或 `#` 後面的部分不算新頁面（除非顯式開啟 `data-hash-routing`）。瀏覽器預渲染的頁面，要等有人真正看到時才計入。
- 在瀏覽器的本地儲存裡儲存一個隨機標識，讓回訪的訪客只算一次。[隱私選項](/zh-Hant/docs/privacy-options)講了它是什麼，以及怎麼關掉。
- 定義 `a7s()`，用來傳送自訂事件、上報付款和讀取訪客識別碼。
- 在 `localhost`、`127.0.0.1` 等本地地址上不傳送任何資料，除非標籤帶有 `data-debug`。

每個事件都是一個很小的請求，內容包括頁面地址、來源地址、視窗寬度、瀏覽器是否宣告自己處於自動化控制之下，以及訪客識別碼。國家或地區、瀏覽器、作業系統、裝置和造訪來源都由我們這邊推斷。IP 地址不會被儲存。

## 屬性

| 屬性 | 含義 |
| --- | --- |
| `data-site` | 網站識別碼，必填。 |
| `data-cookieless` | 不在瀏覽器裡儲存任何東西。請和網站設定裡的無 Cookie 模式一起使用，見[隱私選項](/zh-Hant/docs/privacy-options)。 |
| `data-debug` | 在 `localhost` 上也傳送，並在瀏覽器主控台裡列印每個事件。 |
| `data-api` | 改為把事件發到這個地址，用於你自己網域名稱上的代理，見下文。 |
| `data-outbound-links` | 自動統計外鏈（外部 `http(s)` 連結）點選，事件名 `outbound`，附帶 `{ url }`。 |
| `data-file-downloads` | 自動統計常見檔案下載（PDF、ZIP、CSV、DMG 等）點選，事件名 `file_download`，附帶 `{ url }`。 |
| `data-scroll-depth` | 訪客離開或切換路由時上報一次 `engagement`（`{ scroll_depth, engagement_time_ms }`），僅統計頁面可見時長，不影響跳出率。 |
| `data-hash-routing` | 將 `#` 雜湊路由變化也作為頁面瀏覽統計（適合基於 Hash 的單頁應用）。 |
| `data-form-submissions` | 自動統計原生 `<form>` 提交，事件名 `form_submit`，附帶 `{ form }`（按 `data-a7s-form`、`id`、`name` 或路徑取值）。 |

無需寫 JavaScript，也可以直接在 HTML 元素上加 `data-a7s-event="signup"`（並可用 `data-a7s-prop-<key>="value"` 附帶屬性）自動統計點選；同時原生相容現有的 `class="plausible-event-name=Signup plausible-event-prop-plan=pro"` 類名（`+` 會自動轉為空格）。

## a7s() 函式

```js
a7s('signup');                                                          // 自定义事件
a7s('signup', { plan: 'pro' });                                         // 带属性的自定义事件
a7s('revenue', { amount: 19.99, currency: 'EUR', orderId: 'ord_123' }); // 一笔付款
a7s('visitor');                                                         // 这个浏览器的访客标识
a7s('visitor', (id) => {});                                             // 同上，脚本加载前也能用
```

這些呼叫分別見[自訂事件](/zh-Hant/docs/custom-events)和[收入](/zh-Hant/docs/revenue)。

如果沒有佔位程式碼，指令碼執行之後才有 `a7s`。這時請在頁面的 `load` 事件之後用 `window.a7s?.()` 呼叫，這樣即使指令碼被內容攔截器擋住，也不會報錯：

```js
window.addEventListener('load', () => window.a7s?.('signup'));
```

TypeScript 專案裡宣告一次即可，比如寫在 `a7s.d.ts` 裡：

```ts
interface A7s {
  (name: 'visitor', callback?: (id: string | null) => void): string | null;
  (name: string, props?: Record<string, string | number | boolean>): void;
}
interface Window {
  a7s?: A7s;
}
```

## 排除自己的造訪

不想把自己的造訪算進去，可以開啟你的網站，再開啟瀏覽器主控台，執行：

```js
localStorage.setItem('a7s_ignore', 'true');
```

之後這個瀏覽器不會再為這個網站傳送任何資料。刪掉這一項，就會重新被統計。

## 用自己網域名稱上的代理

有些內容攔截器會擋住發往統計服務的請求。加上 `data-api` 後，指令碼會把事件發到你自己網域名稱上的一個地址，比如 `data-api="/a7s/event"`。這個地址需要把每個請求轉發到 `https://a7s.ai/api/event`：請求體原樣不動，並帶上瀏覽器的 `User-Agent` 請求頭，A7s 要靠它區分真人和自動化客戶端。

這樣一來，A7s 看到的是你代理伺服器的 IP 地址，而不是每位訪客的。這有三個影響：同一地址每分鐘向同一網站最多傳送 600 個事件的限制，會由你的所有訪客共同分攤（如果代理是 Cloudflare Worker，則為每分鐘 1,200 個，A7s 對 Worker 的地址按網站分別計算）；每次造訪的國家或地區都是空的；無 Cookie 模式無法再區分 User-Agent 相同的訪客，會把他們合併成一位。

## 哪些事件會被保留

只有頁面屬於這個網站（主網域名稱、子網域名稱或網站設定中配置的**別名網域名稱**）時，事件才會被保留。別人把你的標籤複製到無關網域名稱上，發來的資料不會被計入。

裝了內容攔截器的瀏覽器可能會擋住指令碼，這些造訪就統計不到。[伺服器端採集](/zh-Hant/docs/server-side)和 [Cloudflare 整合](/zh-Hant/docs/integrations#cloudflare)不受瀏覽器攔截器影響，可穩定記錄 AI 爬蟲與伺服器端事件。
