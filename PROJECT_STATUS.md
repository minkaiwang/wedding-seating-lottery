# 项目状态与问题管理入口（PROJECT_STATUS）

> 本文件为 `wedding-seating-lottery` 仓库的**唯一共享项目状态入口**，用于跨会话、跨工具与跨分支对齐当前阶段、基线版本、缺陷台账与迭代排期。中长期功能规划见 [ROADMAP.md](ROADMAP.md)。

- **项目标识**：`wedding-seating-lottery`（Next.js 15 婚礼排座 + 内置 `log-lottery` Vue 3 抽奖整合栈）
- **仓库远端**：`origin` → `https://github.com/minkaiwang/wedding-seating-lottery.git`；`upstream` → `https://github.com/ajdincatic/wedding-seats.git`
- **当前主版本 / 工作分支**：
  - 主分支：`main`（与 `origin/main` 同步，已合入本轮全部修复、免费商用婚礼字体、新版生产截图与富文本 `README.md`，本地多余分支 `codex/audit-hardening` 与 `fix/audit-and-fonts` 已清理）
- **当前阶段**：公开发布质量收敛已完成（Milestone 1–3 + 二轮视觉/E2E 实机验收 + 富文本图文文档上线），进入常规维护阶段
- **最近核对时间**：2026-12-01
- **权威参考文档**：
  - 仓库总览与快速开始：[README.md](README.md)
  - 后续路线规划：[ROADMAP.md](ROADMAP.md)
  - 双端联动协议：[docs/INTEGRATION.md](docs/INTEGRATION.md)
  - 安全模型：[SECURITY.md](SECURITY.md)
  - 隐私与发布清单：[docs/PRIVACY-CHECKLIST.md](docs/PRIVACY-CHECKLIST.md) · [docs/GITHUB-PUBLISH.md](docs/GITHUB-PUBLISH.md)
  - 第三方与字体许可：[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) · [ACKNOWLEDGMENTS.md](ACKNOWLEDGMENTS.md)

---

## 一、最新全栈验证结果（2026-11-30 修复后实测）

| 检查项 | 命令 | 结果 | 说明 |
|---|---|---|---|
| 排座端 Lint | `npm run lint` | **通过** | 0 errors |
| 排座端单元测试 | `npm run test` | **通过** | 12/12 通过（新增 `tableLayoutGrid.test.ts`） |
| 排座端生产构建 | `npm run build` | **通过** | Next.js 15.5.29，21 个路由编译通过 |
| 抽奖端全量校验 | `npm run verify --prefix log-lottery` | **通过** | `eslint` 0 error + `vitest run` 20/20 通过（新增 `ExcelImportValidation.test.ts`）+ `vue-tsc` & Vite 构建通过，已消除 `Dialog` 命名冲突告警 |
| 排座端依赖审计 | `npm audit --omit=dev --audit-level=high` | **通过** | `found 0 vulnerabilities`（升级 `next@15.5.29`、`eslint-config-next@15.5.29`、`overrides`，并移除 4 个零引用依赖 `html2canvas`/`jspdf`/`@dnd-kit/sortable`/`@dnd-kit/utilities`，减少 24 个依赖包） |
| 抽奖端依赖审计 | `npm audit --prefix log-lottery --omit=dev --audit-level=high` | **通过** | `found 0 vulnerabilities`（升级 `vue@^3.5.46` 并完成 `npm audit fix`） |
| 实机端到端 + 视觉巡检 | Playwright Chromium 全链路脚本（`:3000` + `:6719`） | **通过** | 验证首页/宾客/餐桌/排座/布局/预览/抽奖首页/人员管理/外观字体 9 页面；实测 JSON 导出导入、标签重命名、跳 4 快捷加桌、非法容量拦截、自动排布保留自定义桌名、Bridge 一键导入、模板下载 200、内置中文字体加载与切换；`0` 控制台报错、`0` HTTP 4xx/5xx 请求 |
| 发布前隐私检查 | `npm run check:publish` | **0 错误 / 4 警告** | 仅剩本地 `.env`、`prisma/dev.db`、未移出的 `codex-thread-exporter` 及 `PUBLISH_BLOCKED_TERMS` 未设提示 |

---

## 二、内置免费商用婚礼中文字体（已完成）

全部选用 **SIL Open Font License 1.1** 开源免费商用字体，已压缩为 WOFF2 并登记至 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 与 [ACKNOWLEDGMENTS.md](ACKNOWLEDGMENTS.md)：

| 字体 | 文件与体积 | 覆盖范围 | 应用位置 |
|---|---|---|---|
| **思源宋体 SemiBold**（Source Han Serif CN） | `SourceHanSerifCN-SemiBold.woff2`（`1.97 MB`，8,395 字形） | 完整 GB2312 简体 6,763 字 + 常用婚礼/人名补充字 + 6 国拉丁扩展与全角标点 | 排座端品牌/Hero/页面主标题/打印座位表标题；抽奖端默认大屏主标题（`titleFont`）及字体选择器内置项 |
| **钟齐志莽行书**（Zhi Mang Xing） | `ZhiMangXing-Regular.woff2`（`2.19 MB`，7,017 字形） | 完整 GB2312 简体汉字与标点 | 排座端 `.font-wedding-calligraphy` 备用类；抽奖端字体选择器内置书法字体（不依赖 `window.queryLocalFonts` 权限即可一键切换） |

---

## 三、分级缺陷与风险台账

### P0 — 阻断级

| ID | 模块 | 位置 | 问题概要 | 状态 |
|---|---|---|---|---|
| `BUG-01` | 排座预览页 / 弹窗 | `src/app/(main)/preview/page.tsx`、`src/app/(main)/layout.tsx`、`src/components/Modal.tsx` | 「导入 JSON」确认回调未写入 `pendingConfirmRef` 且关闭顺序会瞬间关闭成功弹窗 | **已修复并验证** |
| `BUG-02` | 抽奖端模板与导入 / `.gitignore` | `.gitignore`、`log-lottery/src/utils/excelImportValidation.ts`、`importExcel.worker.ts`、`useViewModel.ts`、`file.ts` | 模板被 `.gitignore` 忽略导致外部克隆 404；英文 4 列模板拒绝 5 列排座导出并致 loading 卡死 | **已修复并验证**（含单测） |
| `BUG-03` | CI / 依赖安全 | `package.json`、`package-lock.json`、`log-lottery/package.json`、`log-lottery/package-lock.json` | 双端 `npm audit --omit=dev --audit-level=high` 存在高危/严重漏洞导致 CI 必红 | **已修复并验证**（双端 0 漏洞） |

### P1 — 严重级

| ID | 模块 | 位置 | 问题概要 | 状态 |
|---|---|---|---|---|
| `BUG-04` | 抽奖端实时同步 | `log-lottery/src/store/personConfig.ts`、`weddingSeatingLiveSync.ts` | 冷启动首包早于 IndexedDB hydration 时会用空名单覆盖并清空历史中奖记录 | **已修复并验证** |
| `BUG-05` | 抽奖端 IndexedDB 持久化 | `log-lottery/src/utils/dexie/index.ts`、`personConfig.ts`、`weddingSeatingBridge.ts` | `deleteAll` 与 `setAllData` 未串行/未进事务，并发写可能丢名单 | **已修复并验证** |
| `BUG-06` | 排座端实时同步重试 | `src/lib/lotteryLiveSync.ts`、`src/app/(main)/layout.tsx` | 首包重试定时器发送旧快照并递增 `seq`，可能覆盖 1.8s 内的新编辑 | **已修复并验证** |
| `BUG-07` | 排座端标签批量重命名 | `src/app/(main)/layout.tsx` | React 19 下 `renameGuestTag` 返回值恒为 0 导致调用方提前退出 | **已修复并验证** |
| `BUG-08` | 餐桌容量校验 | `src/app/(main)/tables/page.tsx` | 编辑/新增桌台未校验空名与容量，清空可写入 `NaN` 破坏云同步与导出 | **已修复并验证** |
| `BUG-09` | 抽奖端自定义标题迁移 | `log-lottery/src/store/globalConfig.ts` | 网页界面手动修改的「…的婚礼抽奖」标题刷新后被误重置为占位标题 | **已修复并验证** |

### P2 — 中等级

| ID | 模块 | 位置 | 问题概要 | 状态 |
|---|---|---|---|---|
| `BUG-10` | 抽奖端跨域安全 | `log-lottery/src/utils/weddingSeatingOrigins.ts`、`log-lottery/.env.example`、`docs/INTEGRATION.md` | 默认 `postMessage` 白名单残留上游演示域 `wedding-seating-plan-pearl.vercel.app` | **已修复并验证**（含单测） |
| `BUG-11` | 排座端 Bridge 来源校验 | `src/lib/lotteryBridge.ts` | `onMessage` 缺少 `e.source !== child` 校验 | **已修复并验证** |
| `BUG-12` | 云同步 API 与安全头 | `src/app/api/auth/login/route.ts`、`src/app/api/plan/route.ts`、`meta/route.ts`、`loginRateLimit.ts`、`next.config.ts` | 补齐 Prisma 503 异常处理、异步 `bcrypt.compare`、限流键归一化、内网 HTTP 条件 HSTS | **已修复并验证** |
| `BUG-13` | 快捷加桌 / 首页语言 / CSV | `src/app/(main)/tables/page.tsx`、`src/app/page.tsx`、`src/lib/storage.ts` | 修复多语言快捷桌号递增、首页尊重 `preferredLanguage`、CSV 加 UTF-8 BOM 与公式注入防护、空表补 `plannerGuestId` 与延迟 revoke URL | **已修复并验证** |
| `BUG-14` | 布局页 / 排座页 / 清空防抖 | `src/app/(main)/layout/page.tsx`、`src/lib/tableLayoutGrid.ts`、`seating/page.tsx`、`layout.tsx` | 布局画布补 `onDragOver`、尺寸范围校验、自动排布保留自定义桌名（含单测）、移动端可见移除按钮、`clearAll` 后不再写回空方案时间戳 | **已修复并实机验证** |
| `BUG-15` | 二轮深查与实机视觉精修 | `log-lottery/src/views/Config/index.vue`、`SelectFont.vue`、`useViewModel.ts`、`tables/page.tsx`、`i18n.ts`、`app/layout.tsx`、`manifest.json`、`backupRemind.ts`、`LayoutGuestTooltip.tsx`、`DevToolsIndicatorZh.tsx`、`package.json` | 修复抽奖配置页左上角悬浮胶囊遮挡「返回抽奖大屏」与三级菜单跳转 Bug；修 `SelectFont` `browserDisabled` Ref 判真导致悬停禁止光标；重写抽奖导出 Excel 防全局替换误伤姓名；去掉餐桌快捷按钮重复双圆点 `🔵 🔵`；清理标签管理个人化示例词；仅 `VERCEL=1` 载入 Analytics 并移除无用 GA dns-prefetch；PWA 主题色统一为 `#be123c`；移除 4 个零引用依赖（减 24 包）；`sessionStorage` 防护、tooltip 视口钳制与开发指示器 O(1) 扫描 | **已修复并实机验证** |

### P3 — 工程规范与仓库治理

| ID | 模块 | 位置 | 问题概要 | 状态 |
|---|---|---|---|---|
| `OPS-01` | 抽奖端单测与构建配置 | `log-lottery/package.json`、`log-lottery/Dockerfile`、`log-lottery/vite.config.ts` | `verify` 接入 `vitest run`；Dockerfile 升级到 Node 24 + `npm ci`；消除 `Dialog` 自动注册冲突告警 | **已修复并验证** |
| `OPS-02` | Git 分支、Worktree 与工作区治理 | 本地 `E:/wedding`、`origin/research/*`、4 个科研 worktree | 1) 已将无关嵌套目录 `E:/wedding/codex-thread-exporter` 无损移出至 `E:/codex-thread-exporter`（`check:publish` 已报 `No nested Git repositories found`）；2) 已清理废弃本地分支并回归 `main`；3) 4 个科研 worktree 核查结果：`E:/wedding-jsep`（4 处未提交改动）与 `E:/wedding-jsep-holdout`（10 处未提交改动）含未提交内容，故暂保留全部科研分支与 worktree 避免误删论文资料 | **已完成安全项，科研分支暂保留** |

---

## 四、后续待按需处理的科研分支清单

- `E:/wedding-ec-eval` (`research/jss-evidence-alignment @ 4210c83`)：工作树干净
- `E:/wedding-ec-property` (`research/ec-property-evaluation @ 6190930`)：工作树干净
- `E:/wedding-jsep` (`research/jsep-technology-evaluation @ a9ca933`)：**4 处未提交改动**
- `E:/wedding-jsep-holdout` (`detached HEAD @ e7373e2`)：**10 处未提交改动**

> 如后续确认论文实验已归档、不再需要公开展示或本地保留上述分支，再明确指定需要移除的分支/worktree 即可。
