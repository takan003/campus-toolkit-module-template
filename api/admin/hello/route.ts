import { NextRequest, NextResponse } from "next/server";
import { getClientIp, logActivity } from "@/lib/audit";
import { assertSameOrigin } from "@/lib/csrf";
import { requireAdminModule, toAuthResponse } from "@/lib/dal";
import { enforceRateLimit, RATE } from "@/lib/rate-limit";
import { greeting } from "../../../lib/hello";

const MODULE_VALUE = "helloModule";

export async function GET(request: NextRequest) {
  const limited = enforceRateLimit(
    request,
    "hello-module-admin",
    RATE.HELLO_MODULE_ADMIN.limit,
    RATE.HELLO_MODULE_ADMIN.windowMs
  );
  if (limited) return limited;

  const { denial } = await requireAdminModule(MODULE_VALUE);
  if (denial) return toAuthResponse(denial);

  return NextResponse.json(
    {
      success: true,
      message: greeting("campus-toolkit"),
      now: Date.now(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: NextRequest) {
  const limited = enforceRateLimit(
    request,
    "hello-module-admin-mutate",
    RATE.HELLO_MODULE_ADMIN.limit,
    RATE.HELLO_MODULE_ADMIN.windowMs
  );
  if (limited) return limited;

  const originDenied = assertSameOrigin(request);
  if (originDenied) return originDenied;

  const { session, denial } = await requireAdminModule(MODULE_VALUE);
  if (denial) return toAuthResponse(denial);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "請求格式錯誤" }, { status: 400 });
  }

  const raw = (body as { message?: unknown } | null)?.message;
  const message = typeof raw === "string" ? raw.trim() : "";
  if (!message) {
    return NextResponse.json({ success: false, message: "訊息不可空白" }, { status: 400 });
  }
  if (message.length > 200) {
    return NextResponse.json({ success: false, message: "訊息不可超過 200 字" }, { status: 400 });
  }

  await logActivity({
    userId: session.uid,
    role: "admin",
    action: "hello_module_message_sent",
    ip: getClientIp(request),
    details: `模板訊息：${message}`,
  });

  return NextResponse.json({ success: true, message: greeting(message) });
}
