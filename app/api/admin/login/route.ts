import { NextResponse } from "next/server";
import {
  hasAdminPassword,
  setAdminSessionCookie,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const payload = (await request.json()) as { password?: string };

  if (!hasAdminPassword()) {
    return NextResponse.json(
      { message: "ADMIN_PASSWORD cần có ít nhất 8 ký tự." },
      { status: 500 },
    );
  }

  if (!verifyAdminPassword(String(payload.password ?? ""))) {
    return NextResponse.json({ message: "Mật khẩu quản trị không đúng." }, { status: 401 });
  }

  const response = NextResponse.json({ message: "Đăng nhập thành công." });
  setAdminSessionCookie(response);
  return response;
}
