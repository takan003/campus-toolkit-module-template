# campus-toolkit 功能模組起始模板

[![CI](https://github.com/takan003/campus-toolkit-module-template/actions/workflows/ci.yml/badge.svg)](https://github.com/takan003/campus-toolkit-module-template/actions/workflows/ci.yml)

這是一個可以直接開工的空白模組。裡面已經放好：

1. 模組骨架與必要目錄。
1. `module.json` 範例（含路由、權限、限流、稽核）。
1. 一個可以打開的管理頁。
1. 一支含限流、CSRF、鑑權的 API。
1. 給 AI Agent 的 `AGENTS.md`。
1. 開發規劃書模板。

> **市集採公開招募＋邀請審核。** 任何人都可先到市集 repo 開 issue（使用「模組投稿／邀請申請」表單）申請；維護者審核並邀請後才可送投稿 PR，未取得邀請的 PR 會直接關閉。
> 完整規則與 AI 開發流程：  
> <https://github.com/takan003/campus-toolkit-marketplace/blob/main/功能模組開發指南.md>

## 這個模板不是什麼

1. 不是可以直接上架的完成品；`helloModule` 只是佔位名稱。
1. 不是獨立的網站；它要掛進主程式 `campus-toolkit` 才能跑。
1. 沒有資料庫邏輯；要存資料時，自己加 `dataCollections` 與 `scopedDb`。

## 快速開始

### 1. 取得模板

在 GitHub 按 **Use this template**（維護者把 repo 設成 template 後才會出現），或直接 clone：

```bash
git clone https://github.com/takan003/campus-toolkit-module-template.git my-module
cd my-module
```

### 2. 改名（最重要）

把下列佔位字串換成你的模組：

| 佔位值 | 換成 |
|---|---|
| `helloModule` | 你的 camelCase 模組代碼，例如 `clubRegistration` |
| `你好模組（模板）` | 你的模組名稱 |
| `/admin/hello` | 你的管理頁路徑，例如 `/admin/club-registration` |
| `/api/admin/hello` | 你的 API 路徑 |
| `HELLO_MODULE_ADMIN` | `<你的代碼>_ADMIN`（UPPER_SNAKE） |
| `hello_module_message_sent` | `<你的代碼>_...`（snake_case） |
| `你的名字`、`your-account` | 你的作者名稱與 GitHub |

可以用編輯器的「全 repo 搜尋」一次找：

```text
helloModule
你好模組
/admin/hello
/api/admin/hello
HELLO_MODULE
hello_module
```

改名後，資料夾也要跟著改：

```text
admin/hello/          → admin/<你的路徑>/
api/admin/hello/      → api/admin/<你的路徑>/
```

### 3. 準備主程式

```bash
git clone https://github.com/takan003/campus-toolkit.git
cd campus-toolkit
npm install
Copy-Item .env.example .env.local   # Windows PowerShell
# cp .env.example .env.local        # macOS／Linux
npx next typegen
npm run dev
```

`.env.local` 至少要填 Firebase 與 `SESSION_SECRET`（32 字元以上）。

### 4. 掛載模板

先停掉主程式的 dev server，再執行：

```bash
npm run module:link -- <這個模組的絕對路徑> --copy --watch
```

確認 `module.lock.local.json` 的 `source` 是 `link-copy:<路徑>`，再啟動：

```bash
npm run dev
```

### 5. 看結果

1. 登入管理員。
1. 到 `/admin/modules`，應該看到「你好模組（模板）」卡片。
1. 打開 `/admin/hello`。
1. 按「測試 API（GET）」與「送出訊息（POST）」，確認有回應。

### 6. 換成你的功能

1. 修改 `module.json` 的 `routes`、`permission`、`rateLimits`、`auditActions`。
1. 在 `admin/`、`api/`、`lib/`、`types/`、`components/` 加入你的程式。
1. 需要資料時，在 `dataCollections` 宣告集合，使用 `scopedDb("你的模組代碼")`。
1. 需要公告／行事曆時，在 `hooks` 宣告並使用掛勾函式。
1. 更新 `README.md`、`changelog`、`author.version`。
1. 投稿前把 `status` 改成 `live`。

## 常用指令

在**主程式**目錄執行：

```bash
npm run module:check -- <模組路徑>
npm run module:link -- <模組路徑> --copy --watch
npm run module:uninstall -- <模組代碼>
npm run lint
```

在**市集**目錄執行（取得邀請並完成作者公鑰登記後；含旗標的指令用 `node` 直接跑）：

```bash
node scripts/publish-module.mjs <模組路徑> --skip-commit --status experimental --sign-key <你的私鑰檔>
npm run validate
```

## 這個模板示範了什麼

1. `AdminSectionShell` 管理頁閘門。
2. API 的限流、CSRF、鑑權三件套。
3. 主題 token（`bg-card`、`text-t1`、`border-themed`、`btn-theme`、`input-theme`）。
4. 響應式版面與無寫死色票。
5. `auditActions` 與 `logActivity`。
6. `AGENTS.md` 給 AI 的邊界與驗收規則。
7. GitHub Actions：push／PR 時自動跑 `module-check`。

## 授權

MIT。若要使用其他授權，請先與市集維護者確認。
