import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  mergeSiteSettings,
  normalizePartner,
  normalizePost,
  normalizeProject,
  readContentStore,
  writeContentStore,
} from "@/lib/content-store";
import { hasSupabaseConfig } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "Bạn cần đăng nhập quản trị." }, { status: 401 });
  }

  const store = await readContentStore();

  return NextResponse.json({
    ...store,
    storage: hasSupabaseConfig() ? "supabase" : "json",
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "Bạn cần đăng nhập quản trị." }, { status: 401 });
  }

  const payload = (await request.json()) as {
    type?: "post" | "project" | "partner" | "settings";
    data?: Record<string, unknown>;
  };

  if (!payload.type || !payload.data) {
    return NextResponse.json(
      { message: "Thiếu loại nội dung hoặc dữ liệu." },
      { status: 400 },
    );
  }

  const store = await readContentStore();

  if (payload.type === "post") {
    const post = normalizePost(payload.data);

    if (!post.title || !post.summary) {
      return NextResponse.json(
        { message: "Bài viết cần có tiêu đề và mô tả ngắn." },
        { status: 400 },
      );
    }

    const nextPosts = store.posts.filter((item) => item.slug !== post.slug);
    await writeContentStore({ ...store, posts: [post, ...nextPosts] });
    return NextResponse.json({ message: "Đã lưu bài viết.", item: post });
  }

  if (payload.type === "project") {
    const project = normalizeProject(payload.data);

    if (!project.title || !project.student || !project.description) {
      return NextResponse.json(
        { message: "Sản phẩm cần có tiêu đề, sinh viên và mô tả." },
        { status: 400 },
      );
    }

    const nextProjects = store.projects.filter((item) => item.slug !== project.slug);
    await writeContentStore({ ...store, projects: [project, ...nextProjects] });
    return NextResponse.json({ message: "Đã lưu sản phẩm.", item: project });
  }

  if (payload.type === "partner") {
    const partner = normalizePartner(payload.data);

    if (!partner.name || !partner.field || !partner.cooperation) {
      return NextResponse.json(
        { message: "Đối tác cần có tên, lĩnh vực và hình thức hợp tác." },
        { status: 400 },
      );
    }

    const nextPartners = store.partners.filter((item) => item.slug !== partner.slug);
    await writeContentStore({ ...store, partners: [partner, ...nextPartners] });
    return NextResponse.json({ message: "Đã lưu đối tác.", item: partner });
  }

  if (payload.type === "settings") {
    const settings = mergeSiteSettings(store.settings, payload.data);

    await writeContentStore({ ...store, settings });
    return NextResponse.json({ message: "Đã lưu cấu hình giao diện.", item: settings });
  }

  return NextResponse.json({ message: "Loại nội dung không hợp lệ." }, { status: 400 });
}
