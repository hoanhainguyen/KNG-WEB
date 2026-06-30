import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createSlug } from "@/lib/slug";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const bucketName = "media";

function getExtension(fileName: string) {
  const extension = fileName.split(".").pop()?.toLowerCase();
  return extension ? `.${extension}` : "";
}

async function ensureMediaBucket() {
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    throw new Error("Chưa cấu hình Supabase nên chưa thể upload ảnh.");
  }

  const { data: bucket } = await supabase.storage.getBucket(bucketName);

  if (!bucket) {
    const { error } = await supabase.storage.createBucket(bucketName, {
      public: true,
      allowedMimeTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
      fileSizeLimit: "5MB",
    });

    if (error && !error.message.toLowerCase().includes("already exists")) {
      throw error;
    }
  }

  return supabase;
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "Bạn cần đăng nhập quản trị." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = createSlug(String(formData.get("folder") || "uploads"));

    if (!(file instanceof File)) {
      return NextResponse.json({ message: "Thiếu file ảnh." }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ message: "Chỉ hỗ trợ upload file ảnh." }, { status: 400 });
    }

    const supabase = await ensureMediaBucket();
    const extension = getExtension(file.name);
    const baseName = createSlug(file.name.replace(/\.[^.]+$/, "")) || "image";
    const date = new Date();
    const path = `${folder}/${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, "0")}/${Date.now()}-${baseName}${extension}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error } = await supabase.storage.from(bucketName).upload(path, buffer, {
      cacheControl: "31536000",
      contentType: file.type,
      upsert: false,
    });

    if (error) {
      throw error;
    }

    const { data } = supabase.storage.from(bucketName).getPublicUrl(path);

    return NextResponse.json({
      message: "Đã upload ảnh.",
      url: data.publicUrl,
      path,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Không upload được ảnh.",
      },
      { status: 400 },
    );
  }
}
