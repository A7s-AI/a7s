---
title: Microsoft Clarity
description: 一段話，讓 Agent 將 A7s 與 Microsoft Clarity 並行接入或替換，附滾動深度統計。
---

Microsoft Clarity 透過 `clarity.ms/tag/…` 錄製頁面會話與熱力圖，並用 `window.clarity("event", name)` 記錄自訂事件。A7s 不錄製螢幕，提供不到 2 KB 的日常流量、AI 與收入統計（也可按需並行）。

| Microsoft Clarity | A7s |
| --- | --- |
| Clarity 內聯指令碼 | A7s 指令碼標籤 |
| 滾動熱圖（DOM 錄製） | `data-scroll-depth`（輕量深度 + 時長） |
| `clarity('event', 'signup')` | `a7s('signup')` |
| `clarity('identify', ...)` | 不要向 A7s 傳送個人身份資訊 |

如需不在瀏覽器儲存任何資料，見[隱私選項](/zh-Hant/docs/privacy-options)。 也可檢視完整的 [A7s 對比 Microsoft Clarity](/zh-Hant/vs/microsoft-clarity)。

## 貼給 Agent 的話

```text
我的 A7s 網站標識是 SITE_KEY。請分兩步把這個專案的統計從 Microsoft Clarity 遷到 A7s。現在只做第一步，做完就停。

第一步，並行：
- 在每個頁面的 <head> 裡、Microsoft Clarity 指令碼旁邊，按順序加一次這兩行：
  <script>window.a7s=window.a7s||function(){(a7s.q=a7s.q||[]).push(arguments)}</script>
  <script defer data-site="SITE_KEY" data-scroll-depth src="https://a7s.ai/js/a7s.js"></script>
  指令碼會自己統計頁面瀏覽，路由切換也包括在內。不要加頁面瀏覽的呼叫。
- 在每個 window.clarity?.('event', name) 旁補一行 window.a7s?.(name)。
- 不要把 clarity('identify', ...) 或使用者電子郵件、姓名傳給 A7s。
- 不要把電子郵件、姓名或其他個人資訊發給 A7s。
- 最後列出你對映了哪些事件、哪些沒能對映。

第二步，等我開口再做：刪除 clarity.ms 指令碼、@microsoft/clarity 依賴匯入、所有 clarity() 呼叫及相關環境變數。
```
