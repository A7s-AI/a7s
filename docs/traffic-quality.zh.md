---
title: 流量质量
description: 直接访问突然暴涨，哪些访客有过可信交互？筛选整段访问，保留最初的落地页和来源，单独查看疑似自动化流量。
---

直接访问一夜之间翻了几倍，真的有那么多人来看吗？打开仪表盘里的**流量质量**，可以看有多少次访问发生过点击、触摸、按键等操作，再选中一组，从入口页开始查看完整的访问路径。

## 为什么 Plausible、GA4 等工具也可能把自动化访问算作真人

[Plausible 的官方说明](https://plausible.io/docs/bot-traffic-filtering)列出了自动化浏览器、已知爬虫、机房 IP 和异常访问模式等多层过滤，也承认新出现的机器人仍可能漏过。[Google Analytics 的官方文档](https://support.google.com/analytics/answer/18765056?hl=en)也专门解释了伪装成普通浏览器的脚本如何导致流量异常增长。

**一旦伪装的无头浏览器通过这些过滤，Plausible、GA4 等工具仍可能把它算进真人访客。** A7s 默认的「真人」统计也有这个局限。开启流量质量后，你可以保留全量统计，同时单独查看有可信交互的访问，并找出值得核查的异常流量。

[社区反馈 #6](https://github.com/A7s-AI/a7s/issues/6) 就是一个例子。站主同一天在 A7s 看到 2,134 位访客，在自托管的 Plausible 看到 675 位。站主自己给 Plausible 加了门槛，等访客交互后才加载脚本。两者相差的 1,459 人里可能有静默阅读的真人，不能直接当作机器人数量，也不能用这组数字比较两款产品的默认识别率。

![站主公开的访客数，Direct 相差 1,398 人，Google 相差 76 人，Bing 相差 2 人](./media/traffic-quality-sources-zh.svg)

[阅读完整排查过程和站主的七天对照计划](https://a7s.ai/zh/blog/traffic-quality-headless-browsers)。

## 一行改动，开启检测

打开站点安装页或站点设置，在**采集选项**里勾选**流量质量**，用生成的标签替换旧标签。

开启流量质量检测时，请把 `a7s-privacy.js` 换成 `a7s-quality-privacy.js`。兼容模式下把 `a7s.js` 换成 `a7s-quality.js`。保留站点标识、标签属性、调用队列和用户同意逻辑。使用代理时同步部署对应的脚本路径。每页只加载一份统计脚本。

```html
<script defer data-site="SITE_KEY" data-url-privacy="standard" referrerpolicy="no-referrer" src="https://a7s.ai/js/a7s-quality-privacy.js"></script>
```

首次页面浏览无需等待交互。换回对应的不含质量检测的脚本即可停止检测，已有记录按原始数据保留期到期。 [网址隐私保护](/zh/docs/privacy-options)

## 读懂四组访问

进入站点仪表盘，选择**真人**或**全部**，日期选在原始数据保留期内。展开趋势图下方的**流量质量**，点击任一分组即可筛选，再点击一次取消。占比按照访问次数计算，每次访问只属于一组。同一位访客可以多次访问并出现在不同组里，所以各组访客数不能直接相加。

下面是 100 次模拟访问的报表。62 次有可信交互，占全部访问的 62%。其中 5 次未检测，因此分组上方的交互率按 95 次已检测访问计算，62 ÷ 95 约为 65.3%。

![流量质量报表，展示 62 次有交互、22 次未观察到交互、11 次疑似自动化与 5 次未检测的模拟访问](./media/traffic-quality-sessions-zh.png)

| 分组 | 如何解读 |
| --- | --- |
| 有可信交互 `trusted` | 至少一个页面记录到符合条件的浏览器输入。 |
| 未观察到交互 `quiet` | 所有浏览页面都开启了检测，尚未收到交互信号，也未满足异常条件。可能是静默阅读、信号丢失，或访问尚未结束。 |
| 疑似自动化 `suspected` | 未观察到交互，且同时满足多项异常条件。建议优先核查。 |
| 未检测 `unknown` | 没有收到可信交互，且至少一个页面缺少检测记录，或没有页面浏览。旧版脚本数据会在这一组。导入的历史汇总没有可筛选的逐次访问记录。 |

举个例子，一位访客从 Google 进入 `/guide`，打开 `/pricing` 后才第一次点击。选中「有可信交互」仍能看到 **1 位访客、2 次浏览、原来的入口页和 Google 来源**。如果你曾用自定义事件 `verified_human` 模拟检测，切换时请移除。普通事件会影响跳出率，按事件名筛选还会隐藏页面浏览记录。

连续 30 分钟没有活动后，一次访问结束。A7s 会查看报表日期边缘的相邻记录，先判断访问所属分组，再应用页面、来源等筛选。报表只计入日期范围内的数据。

## 哪些信号值得核查

增强版监听浏览器标记为可信的指针按下、触摸开始、滚轮和按键事件。指针相对首次位置移动至少 2 个 CSS 像素也算，单纯的页面滚动不算。浏览时和首次交互时都会检查自动化迹象。能识别出的机器人和 AI Agent 单独统计。[WebDriver 规范](https://www.w3.org/TR/webdriver2/#actions)允许自动化程序产生可信输入，所以这些信号适合分析流量，不能用于真人身份认证。

「疑似自动化」要求同时满足桌面设备、直接访问、只有一次受检页面浏览、没有可信交互、没有普通自定义事件、至少 30 分钟无活动。此外还需要以下线索之一。

- 打开 `/robots.txt`、`/sitemap_index.xml` 等机器常访问的路径，或浏览器报告首个文档返回 404、410，或内外窗口的宽高全为零。
- 同一个 UTC 小时内，同一主机、国家或地区、浏览器版本和系统版本下，至少 10 次这样的访问落在至少 6 条不同的深层路径。

仪表盘还会列出每项线索对应的访问次数。一条访问只记一次，多个信号重叠时依次优先考虑 404 或 410、机器常用路径、零尺寸窗口、深层链接集中访问。API 的 `reviewReasons` 也返回这四项计数。

这是一组可供核查的线索。新页面或交互到达后，分组可能改变。不会仅凭地区、操作系统或跳出就标记异常。建议连续观察 7 天，对比直接访问和搜索来源，再查看疑似流量的入口页。

## 隐私与额度

每次浏览在 30 分钟内最多额外发送一次交互标记。不上传按键内容、指针坐标或移动轨迹。页面随机标识只在内存里存在，服务端结合站点和已有访客标识做单向哈希，关联回原页面。标记不能创建或延长访问，不改变跳出率，不增加自定义事件或页面浏览次数。[无 Cookie 模式](/zh/docs/privacy-options)不增加浏览器存储。标记跟随原始数据保留期。

月度额度仍按真人页面浏览量计算。已识别的机器人不消耗真人 PV 额度。「疑似自动化」仍计入真人 PV，切换筛选不会改变账单。付款没有交互分组，按流量质量筛选后，收入返回 `null`，原有收入归因保持不变。

## API 和 MCP

使用 [API](/zh/docs/api) 时，`dim=quality` 返回分组，`filter=quality:is:trusted` 选出有交互的访问。支持 `is` 和 `is_not` 两种精确匹配。重复传入 `quiet` 和 `suspected` 两个 `is` 条件可以合并查看所有已检测且未收到交互的访问。下面用仪表盘地址中的站点 ID 和你自己环境中的 API 密钥查询。

```sh
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=quality"
curl -H "Authorization: Bearer $A7S_API_KEY" "https://a7s.ai/api/sites/$SITE_ID/stats/breakdown?period=7d&lens=human&dim=entry_page&filter=quality:is:suspected"
```

使用 [MCP](/zh/docs/mcp) 时，可以让助手调用 `get_breakdown`，指定 `dimension: "quality"`。也可以把下面的 `SITE_ID` 换成仪表盘地址里的站点 ID，交给 `get_top_stats`。

```json
{"site_id":"SITE_ID","period":"7d","lens":"human","filters":[{"dimension":"quality","operator":"is","value":"trusted"}]}
```
