<div align="center">

<img src="public/icon.svg" alt="WeddingSeats Icon" width="76" height="76" />

# 💒 WeddingSeats × log-lottery

### 面向婚礼现场的一体化「宾客排座」与「3D 大屏抽奖」开源整合工具链

**Local-First 隐私优先 · 拖拽排桌 · 内置免费商用婚礼中文字体 · 三种双端联动 · 可选云端同步**

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-e11d48?style=flat-square" alt="License: MIT" /></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Node-%3E%3D24-16a34a?style=flat-square&logo=node.js&logoColor=white" alt="Node >=24" /></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-111827?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 15" /></a>
  <a href="log-lottery/package.json"><img src="https://img.shields.io/badge/Vue%203-Three.js-10b981?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue 3 + Three.js" /></a>
  <a href="THIRD_PARTY_NOTICES.md"><img src="https://img.shields.io/badge/Fonts-SIL%20OFL%201.1-d97706?style=flat-square" alt="SIL OFL 1.1 Fonts" /></a>
</p>

<p>
  <a href="#-界面预览">界面预览</a> ·
  <a href="#-核心亮点">核心亮点</a> ·
  <a href="#-5-分钟快速开始">快速开始</a> ·
  <a href="#-排座--抽奖三种联动方式">双端联动</a> ·
  <a href="#-婚礼当天实战清单">现场实战</a> ·
  <a href="#-文档导航">文档索引</a> ·
  <a href="#-致谢--acknowledgments">致谢上游</a>
</p>

</div>

> **English:** An open-source **wedding seating planner + 3D lottery** integration stack built on top of [ajdincatic/wedding-seats](https://github.com/ajdincatic/wedding-seats) and [LOG1997/log-lottery](https://github.com/LOG1997/log-lottery). Features local-first browser storage, built-in SIL OFL 1.1 Chinese wedding typography, Excel / one-click `postMessage` bridge / hidden-iframe live sync, and optional self-hosted cloud sync.

---

> [!IMPORTANT]
> **开源致谢声明**：本仓库定位为 **整合层（Integration Stack）**——排座交互核心来自 [Ajdin Catic · wedding-seats](https://github.com/ajdincatic/wedding-seats)，3D 抽奖与大屏核心来自 [LOG1997 · log-lottery](https://github.com/LOG1997/log-lottery)。我们主要维护两者的数据格式规范、桥接/实时同步协议、内置婚礼字体、安全加固与现场部署文档。完整署名与许可边界见 [致谢章节](#-致谢--acknowledgments) 与 [ACKNOWLEDGMENTS.md](ACKNOWLEDGMENTS.md)。

> [!TIP]
> **Fork / 自用第一步**：开源版默认使用占位名「示例新人」。请先修改 [`src/lib/brand.ts`](src/lib/brand.ts) 与 [`log-lottery/src/constant/brand.ts`](log-lottery/src/constant/brand.ts) 为自己的新人姓名；若本地热更新后顶栏仍显示旧名，执行 `npm run clean:next` 并重启即可。

---

## 🖼️ 界面预览

> 以下全部为生产构建实拍截图（**纯虚构演示数据**，无任何真实宾客信息），已实装 **思源宋体 SemiBold** 与 **钟齐志莽行书** 两款免费商用中文字体。

### 1. 婚礼排座系统（Next.js 15）

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/home.png" alt="排座首页" /><br />
      <strong>排座首页</strong><br />
      <sub>思源宋体典雅主视觉 · 暖粉香槟主题 · 六国语言切换</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/guests.png" alt="宾客管理与实时同步" /><br />
      <strong>宾客管理 & 实时同步开关</strong><br />
      <sub>支持 Excel/CSV 预览导入 · 批量重命名标签 · 后台同步至抽奖</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/seating.png" alt="拖拽排座与智能分桌" /><br />
      <strong>拖拽排座 & 一键智能分桌</strong><br />
      <sub>左名单右桌台实时拖拽 · 超员高亮预警 · Ctrl+Z/Y 撤销重做</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/preview.png" alt="预览与多格式导出" /><br />
      <strong>总览预览 & 多格式导出</strong><br />
      <sub>一键打印 PDF · 带 BOM 中文防乱码 CSV · JSON 备份 · 一键推送抽奖</sub>
    </td>
  </tr>
</table>

### 2. 婚礼 3D 抽奖大屏（内置 `log-lottery`）

<table>
  <tr>
    <td align="center" width="58%">
      <img src="docs/screenshots/lottery-home.png" alt="3D 婚礼抽奖大屏" /><br />
      <strong>3D 球体抽奖大屏</strong><br />
      <sub>宾客姓名、桌号与标签自动同步上屏 · 思源宋体喜庆主标题 · 纯合成内置音效</sub>
    </td>
    <td align="center" width="42%">
      <img src="docs/screenshots/lottery-fonts.png" alt="内置婚礼中文字体选择" /><br />
      <strong>免安装内置婚礼字体</strong><br />
      <sub>无需浏览器本机字体权限，直接下拉切换「思源宋体 / 钟齐志莽行书」</sub>
    </td>
  </tr>
</table>

---

## ✨ 核心亮点

| 能力维度 | 特点与现场价值 |
|---|---|
| 🔒 **Local-First 隐私优先** | 排座存浏览器 `localStorage`，抽奖存浏览器 `IndexedDB`，无需注册、数据默认不离本机；支持随时导出 JSON 离线备份与一键恢复。 |
| 🖋️ **内置免费商用婚礼字体** | 内置 **思源宋体 SemiBold**（`1.97 MB` WOFF2）与 **钟齐志莽行书**（`2.19 MB` WOFF2），均采用 **SIL OFL 1.1** 开源许可，开箱自带中式婚典质感且商用/开源零版权风险。 |
| 🏮 **中式婚宴细节打磨** | 中文界面快捷建桌与自动排列支持 **自动跳过含 4 桌号**（`1、2、3、5…`）；自动排布 **保留「主桌 / VIP」等自定义桌名**；CSV 导出自动带 UTF-8 BOM（Windows 中文 Excel 双击不乱码）并防公式注入。 |
| 🔄 **三模式无缝对接抽奖** | 支持 **Excel 手动导入**、**弹窗一键 Bridge 全量替换**、**隐藏 iframe 实时合并同步**；实时同步保留抽奖端已中奖记录，并记住抽奖端删除的未到场宾客（不会自动恢复）。 |
| 🛡️ **事务持久化与安全基线** | 抽奖端采用 Dexie 原子事务写入与冷启动 Hydration 等待保护，防并发丢名单/清中奖；双端严格校验 `postMessage` 来源 `origin` 与窗口身份 `source`；默认不连接外部音乐或弹幕服务。 |
| ☁️ **可选自托管云同步** | 如需多设备协作，配置 `DATABASE_URL` + `JWT_SECRET` 即可启用 `/sync`（Prisma + JWT + 内存登录限流），不配置时纯前端离线照常运行。 |

---

## 🏗️ 系统架构与双端通信流程

```mermaid
flowchart LR
  subgraph browser["🖥️ 浏览器本地（Local-First）"]
    UI["排座前端\nNext.js 15 (:3000)"]
    LS[("localStorage\n排座方案")]
    LL["抽奖大屏\nlog-lottery (:6719)"]
    IDB[("IndexedDB\n名单与中奖记录")]
    UI <--> LS
    LL <--> IDB
    UI <-->|"Excel / Bridge 弹窗 / 隐藏 iframe 实时同步"| LL
  end

  subgraph cloud["☁️ 可选云端同步（自托管）"]
    API["Next.js API Routes\n/api/auth/* · /api/plan"]
    DB[("Prisma DB\nSQLite / PostgreSQL")]
    API <--> DB
  end

  UI -. "可选：配置 DATABASE_URL 后启用 /sync" .-> API
```

<details>
<summary><strong>📐 查看双端 postMessage 握手与同步时序图（点击展开）</strong></summary>

```mermaid
sequenceDiagram
  participant S as 排座站点 (Next.js)
  participant L as 抽奖站点 (log-lottery)

  rect rgb(255, 241, 242)
    Note over S,L: 方式 B：一键导入 Bridge（全量替换）
    S->>L: window.open(?bridge=1&from=origin)
    L->>S: LOG_LOTTERY_IMPORT_BRIDGE_READY
    S->>L: WEDDING_SEATING_IMPORT (实时最新快照 persons)
    L->>L: Dexie 原子事务 replacePersonList + clearSyncExclusions
    L->>S: WEDDING_SEATING_IMPORT_DONE { ok }
  end

  rect rgb(255, 247, 237)
    Note over S,L: 方式 C：实时同步 Live Sync（增量合并，保留中奖与删人记录）
    S->>L: 隐藏 iframe (?liveSync=1&from=origin&embed=1)
    L->>S: WEDDING_SEATING_SYNC_READY
    S->>L: WEDDING_SEATING_SYNC { seq, persons, guestCount, ... }
    L->>L: 等待冷启动 Hydration → 合并更新（保留 isWin & 排除列表）→ 事务落盘
  end
```

完整协议字段与排障方法见 [docs/INTEGRATION.md](docs/INTEGRATION.md)。

</details>

---

## 🚀 5 分钟快速开始

### 环境要求
- **Node.js ≥ 24**（推荐使用 `npm` 与仓库内置的两份 `package-lock.json`）

### 方式一：完整本地栈（排座 + 抽奖，推荐）

`log-lottery/` 已直接内置在仓库内（非 submodule），一条命令即可并行启动双端：

```bash
git clone https://github.com/minkaiwang/wedding-seating-lottery.git
cd wedding-seating-lottery

# 安装排座端与抽奖端依赖
npm ci
npm ci --prefix log-lottery

# 准备本地环境变量（Windows PowerShell 用 Copy-Item .env.example .env）
cp .env.example .env

# 并行启动排座 (:3000) + 抽奖 (:6719)
npm run dev:stack
```

启动完成后访问：

| 服务 | 本地访问地址 | 说明 |
|---|---|---|
| **💒 婚礼排座系统** | [http://localhost:3000](http://localhost:3000) | 宾客管理、餐桌、拖拽排座、布局、预览导出 |
| **🎉 3D 婚礼抽奖大屏** | [http://localhost:6719/log-lottery/home](http://localhost:6719/log-lottery/home) | 固定 `6719` 端口（`strictPort: true`） |

### 方式二：仅启动排座端（纯前端无数据库）

```bash
npm ci
cp .env.example .env
npm run dev
```

> 无需配置数据库或 `JWT_SECRET` 即可使用全部本地排座、导入导出与备份功能；如需多设备云端同步，再按 [可选云端同步配置](#%EF%B8%8F-可选云端同步与部署) 执行 `npm run db:init`。

---

## 🔗 排座 ↔ 抽奖：三种联动方式怎么选？

| 联动方式 | 触发位置 | 对抽奖端效果 | 抽奖端删「未到场」后 | 适用场景 |
|---|---|---|---|---|
| **A. 导出 Excel 手动导入** | 预览页「导出婚礼抽奖 Excel」 | **全量替换**并清空排除列表 | 需手动维护 | 排座与抽奖不在同一台电脑，或完全离线传 U 盘 |
| **B. 一键导入（Bridge）** | 预览页「一键导入婚礼抽奖」或 `/preview?lottery=1` | 弹窗握手，**全量替换**并清空排除列表 | 再次全量导入会重置 | 宾客名单已最终定稿，希望 3 秒一键同步上大屏 |
| **C. 实时同步（Live Sync）** | 宾客页勾选「实时同步到抽奖」 | 隐藏 iframe 增量**合并**，保留已中奖记录 | **永久记住排除，不会恢复** | 彩排/迎宾期间仍持续微调名单，同时要在抽奖端剔除未到场者 |

> [!WARNING]
> **现场避坑提醒**：排座（`localStorage`）与抽奖（`IndexedDB`）均按 **浏览器 + 访问地址（origin）** 隔离。**婚礼当天请固定使用同一台电脑、同一个浏览器**，并在开场前于预览页导出 **JSON 备份**存到 U 盘或网盘！

---

## ✅ 婚礼当天实战清单

```text
[1] 录名单 & 分桌  →  宾客页批量导入 Excel/CSV → 餐桌页建桌 → 排座页拖拽/一键分桌
[2] 做离线备份    →  预览页「导出 JSON」保存到 U 盘 + 网盘（顺手试一次「导入 JSON」确认可用）
[3] 同步至抽奖    →  按现场习惯选 Excel / 一键 Bridge / 宾客页勾选「实时同步」
[4] 现场微调      →  迎宾时在抽奖端「人员列表」删除未到场宾客（实时同步下不会被恢复）
[5] 彩排试抽      →  抽奖大屏配置奖项与字体（推荐思源宋体 / 钟齐志莽行书），试抽一轮后点「重置已中奖」即可开场
```

详细分步操作见 [docs/USAGE.md](docs/USAGE.md)。

---

## 🖋️ 内置免费商用中文字体

仓库已内置并优化了两款 **SIL Open Font License 1.1** 开源简体中文字体（WOFF2 压缩，支持完整 GB2312 6,763+ 常用字及常用人名/婚礼字），无第三方外链依赖，离线婚礼现场也能毫秒级加载：

| 字体名称 | 文件（WOFF2） | 许可协议 | 默认用途 |
|---|---|---|---|
| **思源宋体 SemiBold**（Source Han Serif CN） | `SourceHanSerifCN-SemiBold.woff2`（`1.97 MB`） | SIL OFL 1.1 | 排座端品牌、首页 Hero、各页主标题、打印座位表标题；抽奖端默认大屏主标题 |
| **钟齐志莽行书**（Zhi Mang Xing） | `ZhiMangXing-Regular.woff2`（`2.19 MB`） | SIL OFL 1.1 | 抽奖端「界面设置 → 标题字体」免安装内置书法字；排座端 `.font-wedding-calligraphy` 样式类 |

---

## ⚙️ 高级配置、部署与常见问题

<details>
<summary><strong>🔑 环境变量一览（点击展开）</strong></summary>

复制 `.env.example` 为 `.env`（**严禁将 `.env` 或真实宾客数据提交到 Git**）：

| 变量 | 所属 | 说明 |
|---|---|---|
| `DATABASE_URL` | 排座 `.env` | Prisma 连接串；本地默认 SQLite (`file:./dev.db`)，线上 Serverless 请换 PostgreSQL 等托管库 |
| `JWT_SECRET` | 排座 `.env` | 启用生产 `/sync` **必填**（≥32 位强随机串）；本地开发可省略 |
| `ADMIN_PASSWORD` | 排座 `.env` | `npm run db:seed` 初始化管理员密码（开发默认 `88888888`；生产强制 ≥12 位非默认强密码） |
| `NEXT_PUBLIC_LOTTERY_IMPORT_URL` | 排座 `.env` | 抽奖「人员名单」完整 URL（默认 `http://localhost:6719/log-lottery/config/person/all`），**修改后需重新 `build`** |
| `NEXT_PUBLIC_SITE_URL` | 排座 `.env` | 公开部署 origin，用于 sitemap、canonical 与结构化数据 |
| `COOKIE_SECURE` / `COOKIE_INSECURE` | 排座 `.env` | 反向代理 / 内网纯 HTTP 环境控制会话 Cookie 与 HSTS（设 `COOKIE_INSECURE=1` 时自动关闭 HSTS） |
| `VITE_WEDDING_SEATING_ORIGINS` | `log-lottery/.env` | 允许 `postMessage` 的线上排座 HTTPS origin（逗号分隔，自动与本地端口白名单合并） |
| `VITE_WEDDING_SEATING_URL` / `VITE_WEDDING_LOTTERY_HOME_URL` | `log-lottery/.env` | 抽奖页左上角悬浮导航胶囊跳转链接 |

</details>

<details>
<summary><strong>☁️ 可选云端同步与 API 路由（点击展开）</strong></summary>

配置 `DATABASE_URL` 并执行 `npm run db:init` 后，顶栏会自动出现 **☁️ 云端**（`/sync`）入口：

| 路由 | 作用 |
|---|---|
| [`GET /api/health`](src/app/api/health/route.ts) | 存活与数据库连通探测 |
| [`POST /api/auth/login`](src/app/api/auth/login/route.ts) | 管理员登录（签发 `HttpOnly` JWT Cookie + 内存失败限流 429） |
| [`POST /api/auth/logout`](src/app/api/auth/logout/route.ts) | 清除会话 Cookie |
| [`GET /api/auth/session`](src/app/api/auth/session/route.ts) | 检查数据库、JWT 与当前登录状态 |
| [`GET/PUT /api/plan`](src/app/api/plan/route.ts) | 按 `planKey` 读写云端方案（含完整结构规范化校验） |
| [`GET /api/plan/meta`](src/app/api/plan/meta/route.ts) | 读取云端更新时间供本地冲突比对 |

安全模型详情见 [SECURITY.md](SECURITY.md)。

</details>

<details>
<summary><strong>🧰 常用命令与全栈校验（点击展开）</strong></summary>

| 命令 | 作用 |
|---|---|
| `npm run dev:stack` | 并行启动排座 (`:3000`) + 抽奖 (`:6719`) |
| `npm run dev` / `dev:3001` / `dev:3002` | 仅启动排座端（备用端口已在抽奖白名单内） |
| `npm run clean:next` | 清理 `.next` 与 `log-lottery/dist` 缓存（改 `brand.ts` 后使用） |
| `npm run verify` | 排座端 ESLint + 单元测试 + 生产构建 |
| `npm run verify:stack` | 排座端 + 抽奖端（ESLint + Vitest + `vue-tsc` + Vite build）全栈校验 |
| `npm run check:publish` | 公开推送前隐私、敏感文件与远端安全自检 |
| `npm run db:init` / `db:studio` | 初始化云端同步数据库 / 打开 Prisma Studio |

CI 见 [`.github/workflows/ci.yml`](.github/workflows/ci.yml)：按变更路径自动验证排座与抽奖双端，并执行 `npm audit --omit=dev --audit-level=high` 门禁。

</details>

<details>
<summary><strong>❓ 常见问题排障速查（点击展开）</strong></summary>

| 现象 | 排查与解决 |
|---|---|
| **一键导入 / 实时同步无反应** | 确认抽奖服务已启动；确认 `NEXT_PUBLIC_LOTTERY_IMPORT_URL` 与实际抽奖 origin 一致；线上部署需在 `log-lottery/.env` 配置 `VITE_WEDDING_SEATING_ORIGINS` 并重新 `build`。 |
| **一键导入 25s 超时** | 检查浏览器是否拦截弹窗，或当前是否全为空白姓名宾客；允许弹窗或改用 Excel 导入。 |
| **改完 `.env` 联动仍指向旧地址** | `NEXT_PUBLIC_*` 与 `VITE_*` 在构建期嵌入前端包，必须重新执行 `npm run build`。 |
| **抽奖删掉的人又回来了** | 检查是否误用了 Bridge/Excel **全量覆盖**；仅「实时同步」合并模式会记住抽奖端删除的排除列表。 |
| **换电脑/换浏览器后名单空了** | 本地数据按浏览器隔离；在旧环境预览页「导出 JSON」，新环境「导入 JSON」即可完整恢复，或启用 `/sync` 云同步。 |
| **6719 端口启动报错** | 抽奖端开启了 `strictPort: true`，请释放占用 6719 的进程，或同步调整 `vite.config.ts` 与 `NEXT_PUBLIC_LOTTERY_IMPORT_URL`。 |

</details>

---

## 📚 文档导航

| 文档 | 内容 |
|---|---|
| [docs/USAGE.md](docs/USAGE.md) | 婚礼筹备与现场执行完整操作指南 |
| [docs/INTEGRATION.md](docs/INTEGRATION.md) | 排座 ↔ 抽奖 `postMessage` 与 Excel 协议规范 |
| [docs/PRIVACY-CHECKLIST.md](docs/PRIVACY-CHECKLIST.md) | 开源前隐私检查清单（切勿提交真实宾客与密钥） |
| [docs/GITHUB-PUBLISH.md](docs/GITHUB-PUBLISH.md) | Fork / 首次公开推送 GitHub 指南 |
| [SECURITY.md](SECURITY.md) | 安全报告通道、认证模型与部署卫生 |
| [PROJECT_STATUS.md](PROJECT_STATUS.md) | 当前项目状态、缺陷修复台账与验证记录 |
| [ROADMAP.md](ROADMAP.md) | 中长期演进路线规划 |
| [ACKNOWLEDGMENTS.md](ACKNOWLEDGMENTS.md) · [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | 上游原作者完整致谢与第三方/字体许可声明 |

---

## 🙏 致谢 / Acknowledgments

本仓库的核心体验归功于两位优秀的开源作者，使用或 Fork 时请同样支持原作者：

| 上游项目 | 作者 | 核心贡献 | 许可与链接 |
|---|---|---|---|
| **[wedding-seats](https://github.com/ajdincatic/wedding-seats)** | [Ajdin Catic](https://github.com/ajdincatic) | 优雅的 Next.js 拖拽排桌界面、多语言与导出基础 | MIT · [官网](https://weddingseats.app) · [请作者喝咖啡](https://buymeacoffee.com/ajdin70230) |
| **[log-lottery](https://github.com/LOG1997/log-lottery)** | [LOG1997](https://github.com/LOG1997) | 成熟的 Vue 3 + Three.js 3D 球体抽奖与大屏配置系统（vendored 基于 `v0.6.0-5`） | MIT · [GitHub 仓库](https://github.com/LOG1997/log-lottery) |

> 排座核心交互问题请优先反馈至 [ajdincatic/wedding-seats](https://github.com/ajdincatic/wedding-seats)；抽奖 3D 核心问题请优先反馈至 [LOG1997/log-lottery](https://github.com/LOG1997/log-lottery)；双端联动、字体与部署问题欢迎在本仓库提 Issue（详见 [CONTRIBUTING.md](CONTRIBUTING.md)）。

---

## 📄 License

本仓库整合层代码采用 [MIT License](LICENSE) 开源；内置免费商用中文字体遵循 **SIL Open Font License 1.1**；上游源码各自遵循原仓库许可证。再分发时请保留致谢与 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
