"use client";

import { useState } from "react";

type Status = { kind: "ok" | "error"; text: string };

export default function HelloPage() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status | null>(null);
  const [busy, setBusy] = useState(false);

  async function ping() {
    setBusy(true);
    setStatus(null);
    try {
      const response = await fetch("/api/admin/hello", { cache: "no-store" });
      const data = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !data.success) {
        throw new Error(data.message || "API 沒有正常回應");
      }
      setStatus({ kind: "ok", text: data.message || "API 正常" });
    } catch (error) {
      setStatus({
        kind: "error",
        text: error instanceof Error ? error.message : "API 測試失敗",
      });
    } finally {
      setBusy(false);
    }
  }

  async function send() {
    setBusy(true);
    setStatus(null);
    try {
      const response = await fetch("/api/admin/hello", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !data.success) {
        throw new Error(data.message || "訊息送出失敗");
      }
      setStatus({ kind: "ok", text: data.message || "已送出" });
      setMessage("");
    } catch (error) {
      setStatus({
        kind: "error",
        text: error instanceof Error ? error.message : "訊息送出失敗",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-3xl space-y-4 p-4">
      <header className="space-y-1">
        <h1 className="text-xl font-bold text-t1">你好模組（模板）</h1>
        <p className="text-t2">這是起始模板。把 `helloModule` 換成你的模組，再開始加功能。</p>
      </header>

      <div className="space-y-3 rounded-lg border border-themed bg-card p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="btn-theme" onClick={ping} disabled={busy}>
            測試 API（GET）
          </button>
          <span className="text-sm text-t3">未登入會回 401；沒有權限會回 403。</span>
        </div>

        <label className="block space-y-1">
          <span className="text-sm font-medium text-t1">訊息</span>
          <input
            className="input-theme w-full"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={200}
            placeholder="輸入一段文字測試 POST"
          />
        </label>

        <button type="button" className="btn-theme" onClick={send} disabled={busy || message.trim() === ""}>
          送出訊息（POST）
        </button>
      </div>

      {status && (
        <p
          role={status.kind === "error" ? "alert" : "status"}
          className={`rounded-lg border border-themed bg-card p-3 text-sm ${
            status.kind === "error" ? "text-danger" : "text-success"
          }`}
        >
          {status.text}
        </p>
      )}

      <div className="rounded-lg border border-themed bg-card p-4 text-sm text-t2">
        <p className="font-medium text-t1">接下來</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>改 `module.json` 的 value、名稱、路由、作者與版本。</li>
          <li>把 `admin/hello` 與 `api/admin/hello` 改成你的路徑。</li>
          <li>在 `lib/`、`types/`、`components/` 加入你的功能。</li>
          <li>需要資料時，在 `dataCollections` 宣告並使用 `scopedDb`。</li>
        </ol>
      </div>
    </section>
  );
}
