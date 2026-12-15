# 功能模組開發規範（AI Agent 必讀）

> 本 repo 是 `campus-toolkit` 的功能模組起始模板。
> 完整規則與範例：<https://github.com/takan003/campus-toolkit-marketplace/blob/main/功能模組開發指南.md>
> 市集採公開招募＋邀請審核：任何人都可先開 issue 申請，取得維護者邀請後才可送投稿 PR。

## 專案定位

1. 本 repo 的模組代碼 `value` 目前是 `helloModule`（佔位值，實作前先改成作者的模組代碼）。
1. 主程式 A 位於 `<A 的絕對路徑>`；本模組以 `module:link --copy --watch` 掛載測試。
1. 市集 C 位於 `<C 的絕對路徑>`；市集採公開招募＋邀請審核，任何人都可先開 issue 申請，但只有作者取得邀請後才能投稿。
1. 本 repo 是最終交付物；不要把 A 的程式碼複製進來，也不要修改 A。

## 任務邊界

1. 只修改本 repo 的檔案。
1. 可以讀 A 的文件與程式碼，但**不得修改** A。
1. 不得 push A 的 `main` 或 C 的 `main`。
1. 不得修改 C 的 `keys.json`、`scripts/`、`.github/`，或他人的模組／release。
1. 不得自行把 `status` 改成 `reviewed`／`official`。
1. 不得自行產生、讀取、提交私鑰或代作者簽章；簽章由作者本人用自己的私鑰執行，token／`.env` 不得提交。

## 必讀文件（依順序）

1. 本 repo 的 `README.md`、`module.json`、`docs/開發規劃書.md`。
1. `<A>/docs/主程式模組與功能模組.md`：§3.1–3.5、§6。
1. `<A>/docs/模組市集與外掛開發.md`：§3.3、§6.3。
1. `<A>/AGENTS.md`：UI 約定 0–5、資料庫規範、E14 掛載鐵律。
1. `<A>/docs/資料庫讀取規範.md`：六鐵律與文末檢查清單。
1. 需要時讀 `<A>/node_modules/next/dist/docs/`，不要憑舊版 Next.js 記憶寫程式。

## 硬性規則

1. `module.json` 是唯一註冊來源；`value` 一旦掛載就不要改。
1. `routes` 不可為空；page 只放 `/admin`、`/student`、`/parent`、`/staff`；api 只放 `/api/`。
1. 檔案路徑必須鏡像 route 路徑：`/admin/foo` → `admin/foo/page.tsx`。
1. 管理頁 `layout.tsx` 必須包 `AdminSectionShell`，`moduleKey` = 模組 `value`。
1. 每個 API 都要有：rate limit、寫入 CSRF、鑑權、非管理端 `requireFeatureModuleEnabled`。
1. 只 import 宿主公開面白名單；不得 import 其他模組或宿主私有檔。
1. 不得新增 npm 依賴；`package.json` 只能有 `scripts`。
1. 不得使用 `node:`、`eval`、`new Function`、變數動態 import。
1. 不得枚舉 `process.env` 或讀取宿主秘密；目前模組專屬密鑰尚未列入公開面，需要秘密時先與維護者討論。
1. 只能存取 `dataCollections` 宣告的集合；第三方集合用 `<value>_` 前綴。
1. 禁止 `users`、`settings`、`activityLog`、`revokedJTIs`。
1. `announcements`／`calendarEvents` 只能走掛勾函式。
1. 名冊與學生個資唯讀。
1. 色彩只用主題 token；禁止寫死色票、CSS 檔、`var()` fallback、寫死寬度。
1. 禁止 `window.alert`／`window.confirm`／`window.prompt`。
1. 收合一律 `<details>`＋`DisclosureArrow`。
1. 讀 Firestore 前先讀六鐵律；禁止無界查詢、N+1、`onSnapshot`、輪詢。
1. 同一版本號不得重新發布不同內容。

## 工作流程

1. 先確認需求：`value`、身分、流程、資料、外部服務、測試帳號、是否已開 issue 申請並取得邀請。
1. 建立骨架與 `module.json`，先跑 `node <A>/scripts/module-check.mjs <本 repo>`。
1. 做最小管理頁＋API，掛載測試；401／404／lock `link-copy:` 都對才繼續。
1. 實作資料層、API、頁面；每輪跑 module-check。
1. 完成後跑 `<A>` 的 `npm run lint`、`npm run module:check -- <本 repo>`。
1. 更新版本／changelog／README。
1. 作者確認後才 commit／push 本 repo。
1. 只有作者明確授權且已取得邀請，才協助 C 的投稿 PR（`experimental`）；簽章由作者本人用自己的私鑰執行。

## 掛載指令（在 A 執行）

    npm run module:uninstall -- <moduleValue>   # 若已掛載
    npm run module:link -- <本 repo 絕對路徑> --copy --watch

1. 掛載前先停 A 的 dev server。
1. 確認 `<A>/module.lock.local.json` 的 `source` 是 `link-copy:<路徑>`。
1. 掛完再啟動 `npm run dev`。
1. `--watch` 必須常駐。

## 驗證清單（交付前）

1. `node <A>/scripts/module-check.mjs <本 repo>`：0 錯誤。
1. `<A>/npm run lint`：通過。
1. `/admin/modules` 看得到卡片。
1. 管理頁可開；未指派帳號被擋。
1. 各身分頁面可開；API 401／403／200 正確。
1. dev log 無 `Module not found`／`is invalid`。
1. 兩個主題（`builtin:dark`、`builtin:highcontrast`）、手機寬度可讀。
1. 沒有寫死色票、CSS 檔、fallback、寫死寬度。
1. 沒有無界查詢、N+1、`onSnapshot`。
1. `dataCollections` 都有宣告。
1. README 與 `module.json` 版本一致。
1. 沒有金鑰、`.env`、`node_modules`、備份檔。

## 遇到這些情況先停下來問作者

1. 還沒有市集邀請。
1. 需要新依賴、外部網路、金鑰或付費服務。
1. 需要修改 A 的公開面或契約。
1. 需要刪除、遷移或大量改寫資料。
1. 無法判斷是否為個資，或查詢可能掃描整間學校。
1. 規格與宿主契約衝突。

## 回報格式

1. 本次完成的功能與檔案。
1. 跑過的指令與結果。
1. 需要作者決策的事項。
1. 已知限制／未完成事項。
1. 是否已建立 PR（連結）。
