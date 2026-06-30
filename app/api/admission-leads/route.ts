import { NextResponse } from "next/server";
import { saveAdmissionLead } from "@/lib/content-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const payload = (await request.json()) as Record<string, unknown>;

  try {
    const lead = await saveAdmissionLead({
      fullName: String(payload.fullName ?? ""),
      phone: String(payload.phone ?? ""),
      email: String(payload.email ?? ""),
      school: String(payload.school ?? ""),
      province: String(payload.province ?? ""),
      interestedProgram: String(payload.program ?? payload.interestedProgram ?? ""),
      message: String(payload.message ?? ""),
      source: "admission-form",
    });

    return NextResponse.json({ message: "Đã ghi nhận thông tin tư vấn.", lead });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "Không lưu được thông tin tư vấn.",
      },
      { status: 400 },
    );
  }
}
