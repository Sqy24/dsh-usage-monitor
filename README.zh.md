# DSH 用量监控

一个面向 **DeepSeek Harness（DSH）** 的本地只读用量面板，灵感来自 [Antigravity Usage Monitor](https://github.com/yuhuan-dev/antigravity-usage-monitor)。它把 DSH 自己的会话日志整理成 Token、缓存、生成速度、首字延迟、上下文压力与逐次调用记录。

本插件已安装到当前桌面版 profile，侧栏入口名为 **用量监控**（英文界面为 **Usage monitor**），位于“代码评审”和“SSH”之间。

## 功能

- **总览**：支持 24 小时、7 天、30 天与全部时间。四张关键指标卡带上一周期对比，另有调用/会话/轮次/工具计数、叠放 Token 趋势、Token 构成、模型与工作区排行。趋势图支持鼠标悬停、键盘聚焦后 ←/→/Home/End，以及等价的读屏表格。
- **会话**：可按标题、工作区、模型或 ID 搜索，并按最近活动、Token、调用数、上下文占用排序。展开可看最近一次请求的上下文占用、平均速度、首字中位数、缓存命中、工具错误、会话 ID；可跳转到该会话的调用明细或“打开会话”。
- **调用明细**：可按会话、模型筛选；按最新、Token、速度、首字或模型响应耗时排序；支持分页。每行显示 Token 构成、首字延迟、生成速度、模型响应耗时、工具数与错误数。点击会话名可只看该会话。
- **反馈**：包含扫描计数、指标口径说明、缺失用量标记、会话读取失败提示；每 15 秒后台刷新，右上角可立即刷新。

## 安装

当前工作区中的副本已通过 DSH 插件管理器安装并启用。要在其他 profile 使用：

1. 克隆或下载本仓库到一个目录；若改过源码，先运行测试与构建。
2. 在 DSH 中打开 **插件 → 添加插件**，选择该本地目录；或用插件管理器指向该目录。
3. 点击侧栏 **用量监控**。

支持 DSH `^0.3.0-rc.4` 与 `^0.4.0-rc.1`；当前版本在 `0.4.0-rc.1` 上验证。客户端仅用于 Web 端（`dsh.client.platform: web`）。

## 指标口径

| 指标 | 面板采用的定义 |
| --- | --- |
| 总 Token | 未缓存输入 + 缓存读取 + 缓存写入 + 输出 |
| 推理 Token | 单独显示；已包含在输出中，不重复相加 |
| 缓存命中率 | 缓存读取 Token ÷ 全部提示词 Token（未缓存输入 + 缓存读取 + 缓存写入） |
| 首字延迟（TTFT） | `step/start` → 第一条流式 Token 的时间；兼容单个 `chunk` 记录 |
| 生成速度（tok/s） | 输出 Token ÷ 首尾流式分块之间的耗时；生成时间不足 50 毫秒的调用不计入平均 |
| 模型响应耗时 | `step/start` → 最终 `assistant/message`，只覆盖模型调用，不含之后的工具执行时间 |
| 上下文占用 | 最近一次请求的提示词 Token（输入 + 缓存读取 + 缓存写入）÷ `request/context` 给出的窗口 |
| 7 天 / 30 天 | 本地自然日，包含今天 |
| 24 小时 | 滚动 24 小时窗口 |

只统计会话自身的事件。fork 会话的继承前缀（`inheritedEventCount`）会被跳过，避免重复计数。子代理会话作为独立会话出现；它们产生的是真实用量，会计入合计。没有 `usage` 的调用仍会显示，但 Token 计为 0 并打上标记，不做估算。

DSH 没有统一的本地订阅配额接口，所以面板**不展示配额池，也不编造费用估算**，不联网同步价格。

## 隐私与安全

- 通过 DSH 的 `sessionQuery` 服务读取日志；派生统计只保存在进程内存中。
- 只注册只读的 GET/HEAD JSON 路由，沿用 DSH `webServer` 默认的登录鉴权；没有写接口。
- 不发起外部请求，不为统计读取凭据、账号或消息正文；仅展示会话元数据中的标题、工作区路径等。
- 不修改 DSH 自带的会话数据；移除插件只会清理正常的 profile 包元数据。

## 配置

bundle 补丁默认 `refreshSeconds: 15`，允许 5–300 秒。可以在 Cordis 补丁层覆盖该行配置（例如 `refreshSeconds: 30`），然后让 profile 重新组合。面板头部会显示当前刷新周期。

## 开发

```powershell
cd dsh-usage-monitor
node --test test/*.test.mjs
node scripts/build-client.mjs   # JSX + CSS → client.js；通过 npx 获取 esbuild 0.25.10
node scripts/validate.mjs       # 校验 manifest、资源、locale、token 与隔离约束
```

文件：

- [index.js](./index.js)：Host 入口与路由注册。
- [lib/usage-core.js](./lib/usage-core.js)：纯函数解析、指标、范围、趋势与调用查询。
- [lib/monitor.js](./lib/monitor.js)：增量扫描缓存与受鉴权的只读 HTTP 资源。
- [src/client.jsx](./src/client.jsx)、[src/styles.css](./src/styles.css)：React 界面与主题 Token 样式。
- [src/i18n.js](./src/i18n.js)：中英文界面字典。
- [client.js](./client.js)：DSH 模块加载器使用的编译产物。
- [test](./test)：指标、范围、查询、缓存与 HTTP 测试。

## 限制

- 只统计当前 DSH profile 会话查询服务可见的会话；其他 profile 或远端机器不在此面板。
- 首次扫描会完整读取各会话；之后只重读有变化的持久化会话和内存中的活跃会话。历史很大时首次加载可能需要几秒。
- TTFT 与 tok/s 是依据日志中的流式时间戳估算的，非服务端计费遥测。
- 界面只使用 DSH alias Token；明暗主题由宿主决定，图标自带配色。

## 许可

MIT。实现与图标均为本 bundle 原创；上游项目仅作为功能方向参考，未复制其代码或素材。
