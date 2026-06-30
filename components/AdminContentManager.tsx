"use client";

import {
  Building2,
  Download,
  ExternalLink,
  FileText,
  ImageIcon,
  LogOut,
  PackagePlus,
  RefreshCcw,
  Save,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ContentStore } from "@/types/content";

type AdminContentStore = ContentStore & {
  storage?: "json" | "supabase";
};

type Status = {
  type: "idle" | "success" | "error";
  message: string;
};

const heroPageOptions = [
  { value: "gioi-thieu", label: "Giới thiệu" },
  { value: "dao-tao", label: "Đào tạo" },
  { value: "san-pham-sinh-vien", label: "Sản phẩm" },
  { value: "tai-nguyen", label: "Tài nguyên" },
  { value: "nghien-cuu", label: "Nghiên cứu" },
  { value: "hoat-dong", label: "Hoạt động" },
  { value: "doanh-nghiep", label: "Doanh nghiệp" },
  { value: "tuyen-sinh", label: "Tuyển sinh" },
  { value: "lien-he", label: "Liên hệ" },
];

const initialStore: AdminContentStore = {
  posts: [],
  projects: [],
  partners: [],
  leads: [],
  settings: {},
  updatedAt: "",
  storage: "json",
};

export function AdminContentManager() {
  const [activeTab, setActiveTab] = useState<"post" | "project" | "partner" | "settings">("post");
  const [authenticated, setAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [store, setStore] = useState<AdminContentStore>(initialStore);
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });
  const [loading, setLoading] = useState(false);

  async function loadContent() {
    setLoading(true);
    try {
      const response = await fetch("/api/content", { cache: "no-store" });

      if (response.status === 401) {
        setAuthenticated(false);
        return;
      }

      const data = (await response.json()) as AdminContentStore;
      setStore(data);
    } catch {
      setStatus({ type: "error", message: "Không tải được dữ liệu nội dung." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let mounted = true;

    async function checkSession() {
      try {
        const response = await fetch("/api/admin/session", { cache: "no-store" });
        const data = (await response.json()) as { authenticated?: boolean };

        if (mounted) {
          setAuthenticated(Boolean(data.authenticated));
          setAuthChecked(true);
        }

        if (data.authenticated) {
          await loadContent();
        }
      } catch {
        if (mounted) {
          setAuthenticated(false);
          setAuthChecked(true);
        }
      }
    }

    void checkSession();

    return () => {
      mounted = false;
    };
  }, []);

  async function handleLogin(password: string) {
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Không đăng nhập được.");
      }

      setAuthenticated(true);
      setStatus({ type: "success", message: "Đăng nhập quản trị thành công." });
      await loadContent();
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Không đăng nhập được.",
      });
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setStore(initialStore);
    setStatus({ type: "idle", message: "" });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: activeTab, data }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Không lưu được nội dung.");
      }

      form.reset();
      setStatus({ type: "success", message: result.message || "Đã lưu nội dung." });
      await loadContent();
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Không lưu được nội dung.",
      });
    }
  }

  const exportHref = useMemo(() => {
    const json = JSON.stringify(store, null, 2);
    return `data:application/json;charset=utf-8,${encodeURIComponent(json)}`;
  }, [store]);

  if (!authChecked) {
    return (
      <div className="rounded-md border border-[#E6DDD0] bg-white p-6 text-sm font-semibold text-[#4A2C1A] shadow-sm">
        Đang kiểm tra phiên quản trị...
      </div>
    );
  }

  if (!authenticated) {
    return <AdminLogin status={status} onLogin={handleLogin} />;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
      <section className="rounded-md border border-[#E6DDD0] bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActiveTab("post")}
              className={`inline-flex min-h-11 items-center rounded-md px-4 py-2 text-sm font-bold ${
                activeTab === "post"
                  ? "bg-[#0F766E] text-white"
                  : "bg-[#F5EFE6] text-[#4A2C1A]"
              }`}
            >
              <FileText className="mr-2 h-4 w-4" />
              Bài viết
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("project")}
              className={`inline-flex min-h-11 items-center rounded-md px-4 py-2 text-sm font-bold ${
                activeTab === "project"
                  ? "bg-[#0F766E] text-white"
                  : "bg-[#F5EFE6] text-[#4A2C1A]"
              }`}
            >
              <PackagePlus className="mr-2 h-4 w-4" />
              Sản phẩm
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("partner")}
              className={`inline-flex min-h-11 items-center rounded-md px-4 py-2 text-sm font-bold ${
                activeTab === "partner"
                  ? "bg-[#0F766E] text-white"
                  : "bg-[#F5EFE6] text-[#4A2C1A]"
              }`}
            >
              <Building2 className="mr-2 h-4 w-4" />
              {"\u0110\u1ed1i t\u00e1c"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("settings")}
              className={`inline-flex min-h-11 items-center rounded-md px-4 py-2 text-sm font-bold ${
                activeTab === "settings"
                  ? "bg-[#0F766E] text-white"
                  : "bg-[#F5EFE6] text-[#4A2C1A]"
              }`}
            >
              <ImageIcon className="mr-2 h-4 w-4" />
              {"Giao di\u1ec7n"}
            </button>
          </div>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex min-h-10 items-center rounded-md border border-[#D8CBB9] px-3 text-sm font-bold text-[#4A2C1A]"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Đăng xuất
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          {activeTab === "post" ? <PostFields /> : null}
          {activeTab === "project" ? <ProjectFields /> : null}
          {activeTab === "partner" ? <PartnerFields /> : null}
          {activeTab === "settings" ? (
            <SettingsFields
              key={JSON.stringify(store.settings.pageHeroImages ?? {}) || (store.settings.resourceHeroImages ?? []).join("|") || store.settings.resourceHeroImage || "empty"}
              settings={store.settings}
            />
          ) : null}
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#8B5A2B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#4A2C1A]"
          >
            <Save className="mr-2 h-4 w-4" />
            Lưu nội dung
          </button>
          <StatusMessage status={status} />
        </form>
      </section>

      <section className="rounded-md border border-[#E6DDD0] bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase text-[#0F766E]">Nội dung đã lưu</p>
            <h2 className="mt-2 text-2xl font-bold text-[#2E2E2E]">Content store</h2>
            <p className="mt-2 text-sm font-semibold text-[#5A5A5A]">
              Đang dùng: {store.storage === "supabase" ? "Supabase Database" : "JSON local"}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void loadContent()}
              className="inline-flex min-h-10 items-center rounded-md border border-[#D8CBB9] px-3 text-sm font-bold text-[#4A2C1A]"
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              {loading ? "Đang tải" : "Tải lại"}
            </button>
            <a
              href={exportHref}
              download="content-store.json"
              className="inline-flex min-h-10 items-center rounded-md bg-[#17211A] px-3 text-sm font-bold text-white"
            >
              <Download className="mr-2 h-4 w-4" />
              Tải JSON
            </a>
          </div>
        </div>

        <div className="mt-6 grid gap-6">
          <ContentList
            title="Bài viết mới"
            empty="Chưa có bài viết tự nhập."
            items={store.posts.map((post) => ({
              title: post.title,
              meta: `${getSectionLabel(post.section)} / ${getPlacementLabel(post.placement)} · ${post.category} · ${post.date} · ${post.status === "draft" ? "Bản nháp" : "Đã xuất bản"}`,
              href: `/tin-tuc/${post.slug}`,
            }))}
          />
          <ContentList
            title="Sản phẩm sinh viên mới"
            empty="Chưa có sản phẩm tự nhập."
            items={store.projects.map((project) => ({
              title: project.title,
              meta: `${project.category} · ${project.student} · ${project.year}`,
              href: `/san-pham-sinh-vien/${project.slug}`,
            }))}
          />
          <ContentList
            title={"\u0110\u1ed1i t\u00e1c m\u1edbi"}
            empty={"Ch\u01b0a c\u00f3 \u0111\u1ed1i t\u00e1c t\u1ef1 nh\u1eadp."}
            items={store.partners.map((partner) => ({
              title: partner.name,
              meta: `${partner.field} · ${partner.cooperation} · ${partner.status === "draft" ? "Bản nháp" : "Đã xuất bản"}`,
              href: partner.website || "/doanh-nghiep",
            }))}
          />
          <ContentList
            title={"C\u1ea5u h\u00ecnh giao di\u1ec7n"}
            empty={"Ch\u01b0a c\u00f3 c\u1ea5u h\u00ecnh giao di\u1ec7n t\u1ef1 nh\u1eadp."}
            items={
              Object.values(store.settings.pageHeroImages ?? {}).some((images) => images.length) ||
              store.settings.resourceHeroImages?.length ||
              store.settings.resourceHeroImage
                ? [
                    {
                      title: "Carousel hero theo mục",
                      meta: `${Object.keys(store.settings.pageHeroImages ?? {}).length || (store.settings.resourceHeroImage ? 1 : 0)} mục đã cấu hình`,
                      href: "/quan-tri",
                    },
                  ]
                : []
            }
          />
          <p className="rounded-md bg-[#F5EFE6] p-4 text-sm leading-6 text-[#4A2C1A]">
            {store.storage === "supabase"
              ? "Dữ liệu đang được lưu trong Supabase. Upload ảnh dùng bucket media và chỉ hoạt động sau khi đăng nhập quản trị."
              : "Dữ liệu đang được lưu vào content/content-store.json. Thêm biến môi trường Supabase để tự chuyển sang database."}
          </p>
        </div>
      </section>
    </div>
  );
}

function AdminLogin({
  status,
  onLogin,
}: {
  status: Status;
  onLogin: (password: string) => Promise<void>;
}) {
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    await onLogin(password);
    setSubmitting(false);
  }

  return (
    <section className="mx-auto max-w-xl rounded-md border border-[#E6DDD0] bg-white p-6 shadow-sm">
      <p className="text-sm font-bold uppercase text-[#0F766E]">Đăng nhập quản trị</p>
      <h2 className="mt-3 text-2xl font-bold text-[#2E2E2E]">Nhập mật khẩu admin</h2>
      <p className="mt-3 text-sm leading-6 text-[#5A5A5A]">
        Mật khẩu đang được lưu trong biến môi trường <strong>ADMIN_PASSWORD</strong> của
        file <strong>.env.local</strong>.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <label className="grid gap-2 text-sm font-bold text-[#2E2E2E]">
          Mật khẩu
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            className="min-h-11 rounded-md border border-[#D8CBB9] bg-[#FBFAF8] px-3 text-sm font-normal outline-none transition focus:border-[#8B5A2B] focus:ring-2 focus:ring-[#8B5A2B]/15"
          />
        </label>
        <button
          type="submit"
          disabled={submitting}
          className="min-h-12 rounded-md bg-[#8B5A2B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#4A2C1A] disabled:opacity-60"
        >
          {submitting ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
        <StatusMessage status={status} />
      </form>
    </section>
  );
}

function StatusMessage({ status }: { status: Status }) {
  if (!status.message) {
    return null;
  }

  return (
    <p
      className={`rounded-md px-4 py-3 text-sm font-semibold ${
        status.type === "success"
          ? "bg-[#6B7A40]/12 text-[#3E4A20]"
          : "bg-red-50 text-red-700"
      }`}
    >
      {status.message}
    </p>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-[#2E2E2E]">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="min-h-11 rounded-md border border-[#D8CBB9] bg-[#FBFAF8] px-3 text-sm font-normal outline-none transition focus:border-[#8B5A2B] focus:ring-2 focus:ring-[#8B5A2B]/15"
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
  value,
  onChange,
  helperText,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
  helperText?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-[#2E2E2E]">
      {label}
      <select
        name={name}
        value={value}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        className="min-h-11 rounded-md border border-[#D8CBB9] bg-[#FBFAF8] px-3 text-sm font-normal outline-none transition focus:border-[#8B5A2B] focus:ring-2 focus:ring-[#8B5A2B]/15"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {helperText ? <span className="text-xs font-semibold text-[#6B6B6B]">{helperText}</span> : null}
    </label>
  );
}

function TextareaField({
  label,
  name,
  required = false,
  rows = 4,
  placeholder,
  defaultValue,
}: {
  label: string;
  name: string;
  required?: boolean;
  rows?: number;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-[#2E2E2E]">
      {label}
      <textarea
        name={name}
        required={required}
        rows={rows}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="rounded-md border border-[#D8CBB9] bg-[#FBFAF8] px-3 py-3 text-sm font-normal outline-none transition focus:border-[#8B5A2B] focus:ring-2 focus:ring-[#8B5A2B]/15"
      />
    </label>
  );
}

function ImageUploadField({
  label,
  folder,
  name = "image",
  initialUrl = "",
}: {
  label: string;
  folder: string;
  name?: string;
  initialUrl?: string;
}) {
  const [url, setUrl] = useState(initialUrl);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setUploading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const response = await fetch("/api/uploads", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as { message?: string; url?: string };

      if (!response.ok || !result.url) {
        throw new Error(result.message || "Không upload được ảnh.");
      }

      setUrl(result.url);
      setMessage("Đã upload ảnh và điền URL vào form.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Không upload được ảnh.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div className="grid gap-3 rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-4">
      <label className="grid gap-2 text-sm font-bold text-[#2E2E2E]">
        {label}
        <input
          type="file"
          accept="image/*"
          onChange={(event) => void handleUpload(event)}
          className="min-h-11 rounded-md border border-[#D8CBB9] bg-white px-3 py-2 text-sm font-normal outline-none"
        />
      </label>
      <label className="grid gap-2 text-sm font-bold text-[#2E2E2E]">
        Hoặc dán URL ảnh
        <input
          name={name}
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://..."
          className="min-h-11 rounded-md border border-[#D8CBB9] bg-white px-3 text-sm font-normal outline-none transition focus:border-[#8B5A2B] focus:ring-2 focus:ring-[#8B5A2B]/15"
        />
      </label>
      {url ? (
        <div className="relative aspect-[16/9] overflow-hidden rounded-md border border-[#E6DDD0] bg-white">
          <Image src={url} alt="Ảnh đã chọn" fill sizes="480px" className="object-cover" />
        </div>
      ) : null}
      {message || uploading ? (
        <p className="text-sm font-semibold text-[#4A2C1A]">
          {uploading ? "Đang upload ảnh..." : message}
        </p>
      ) : null}
    </div>
  );
}

function PostFields() {
  const sectionOptions = [
    { value: "hoat-dong", label: "Ho\u1ea1t \u0111\u1ed9ng" },
    { value: "nghien-cuu", label: "Nghi\u00ean c\u1ee9u" },
    { value: "tuyen-sinh", label: "Tuy\u1ec3n sinh" },
    { value: "doanh-nghiep", label: "Doanh nghi\u1ec7p" },
  ];
  const placementOptionsBySection: Record<string, { value: string; label: string }[]> = {
    "hoat-dong": [{ value: "tong-quan", label: "T\u1ed5ng quan / Tin ho\u1ea1t \u0111\u1ed9ng" }],
    "nghien-cuu": [{ value: "tong-quan", label: "T\u1ed5ng quan / B\u00e0i nghi\u00ean c\u1ee9u" }],
    "tuyen-sinh": [{ value: "tong-quan", label: "T\u1ed5ng quan / B\u00e0i tuy\u1ec3n sinh" }],
    "doanh-nghiep": [
      { value: "tong-quan", label: "T\u1ed5ng quan / B\u00e0i vi\u1ebft li\u00ean quan" },
      { value: "hop-tac", label: "H\u1ee3p t\u00e1c" },
      { value: "doi-tac", label: "\u0110\u1ed1i t\u00e1c" },
      { value: "tuyen-dung", label: "Tuy\u1ec3n d\u1ee5ng / Th\u1ef1c t\u1eadp" },
      { value: "dat-hang-nghien-cuu", label: "\u0110\u1eb7t h\u00e0ng nghi\u00ean c\u1ee9u" },
    ],
  };
  const [selectedSection, setSelectedSection] = useState(sectionOptions[0].value);
  const placementOptions = placementOptionsBySection[selectedSection] ?? placementOptionsBySection["hoat-dong"];

  return (
    <>
      <Field label={"Ti\u00eau \u0111\u1ec1 b\u00e0i vi\u1ebft"} name="title" required />
      <SelectField
        label={"Hi\u1ec3n th\u1ecb \u1edf m\u1ee5c"}
        name="section"
        options={sectionOptions}
        value={selectedSection}
        onChange={setSelectedSection}
      />
      <SelectField
        key={selectedSection}
        label={"V\u1ecb tr\u00ed trong m\u1ee5c"}
        name="placement"
        options={placementOptions}
        helperText={
          selectedSection === "doanh-nghiep"
            ? "Ch\u1ecdn \u0111\u00fang kh\u1ed1i trong trang Doanh nghi\u1ec7p: H\u1ee3p t\u00e1c, \u0110\u1ed1i t\u00e1c, tuy\u1ec3n d\u1ee5ng ho\u1eb7c \u0111\u1eb7t h\u00e0ng nghi\u00ean c\u1ee9u."
            : "M\u1ee5c n\u00e0y ch\u1ec9 c\u00f3 v\u1ecb tr\u00ed t\u1ed5ng quan, b\u00e0i vi\u1ebft s\u1ebd hi\u1ec3n th\u1ecb trong trang \u0111\u00e3 ch\u1ecdn."
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={"Danh m\u1ee5c"} name="category" placeholder={"Workshop, Tin t\u1ee9c, Seminar..."} />
        <Field label={"Ng\u00e0y \u0111\u0103ng"} name="date" type="date" />
      </div>
      <ImageUploadField label={"\u1ea2nh \u0111\u1ea1i di\u1ec7n"} folder="posts" />
      <Field label={"T\u00e1c gi\u1ea3"} name="author" placeholder={"Ban truy\u1ec1n th\u00f4ng ng\u00e0nh"} />
      <TextareaField label={"M\u00f4 t\u1ea3 ng\u1eafn"} name="summary" required rows={3} />
      <TextareaField
        label={"N\u1ed9i dung b\u00e0i vi\u1ebft"}
        name="content"
        rows={8}
        placeholder={"M\u1ed7i \u0111o\u1ea1n vi\u1ebft tr\u00ean m\u1ed9t d\u00f2ng \u0111\u1ec3 hi\u1ec3n th\u1ecb th\u00e0nh c\u00e1c \u0111o\u1ea1n v\u0103n ri\u00eang."}
      />
    </>
  );
}

function getSectionLabel(section: string | undefined) {
  const labels: Record<string, string> = {
    "hoat-dong": "Hoạt động",
    "nghien-cuu": "Nghiên cứu",
    "tuyen-sinh": "Tuyển sinh",
    "doanh-nghiep": "Doanh nghiệp",
  };

  return labels[section ?? "hoat-dong"] ?? "Hoạt động";
}

function getPlacementLabel(placement: string | undefined) {
  const labels: Record<string, string> = {
    "tong-quan": "Tổng quan",
    "hop-tac": "Hợp tác",
    "doi-tac": "Đối tác",
    "tuyen-dung": "Tuyển dụng / Thực tập",
    "dat-hang-nghien-cuu": "Đặt hàng nghiên cứu",
  };

  return labels[placement ?? "tong-quan"] ?? "Tổng quan";
}

function ProjectFields() {
  return (
    <>
      <Field label="Tên sản phẩm" name="title" required />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Danh mục" name="category" placeholder="Sản phẩm gỗ, Dự án CNC..." />
        <Field label="Năm thực hiện" name="year" type="number" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Sinh viên thực hiện" name="student" required />
        <Field label="Giảng viên hướng dẫn" name="advisor" />
      </div>
      <ImageUploadField label="Ảnh sản phẩm" folder="student-projects" />
      <Field label="Vật liệu" name="material" />
      <Field label="Công nghệ sử dụng" name="technology" />
      <TextareaField label="Mô tả sản phẩm" name="description" required rows={5} />
    </>
  );
}

function PartnerFields() {
  return (
    <>
      <Field label={"\u0110\u1ed1i t\u00e1c / Doanh nghi\u1ec7p"} name="name" required />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={"\u0110\u01b0\u1eddng d\u1eabn website"} name="website" placeholder="https://..." />
        <Field label={"\u0110\u1ed9 \u01b0u ti\u00ean hi\u1ec3n th\u1ecb"} name="order" type="number" placeholder="1, 2, 3..." />
      </div>
      <ImageUploadField label={"Logo / \u1ea3nh \u0111\u1ea1i di\u1ec7n \u0111\u1ed1i t\u00e1c"} folder="partners" name="logo" />
      <Field label={"\u0110\u01b0\u1eddng d\u1eabn slug"} name="slug" placeholder="an-cuong-wood" />
      <Field label={"L\u0129nh v\u1ef1c"} name="field" required placeholder="V\u1eadt li\u1ec7u g\u1ed7, n\u1ed9i th\u1ea5t cao c\u1ea5p, CNC..." />
      <TextareaField
        label={"\u0110\u1ecbnh h\u01b0\u1edbng h\u1ee3p t\u00e1c"}
        name="cooperation"
        required
        rows={4}
        placeholder={"Th\u1ef1c t\u1eadp, seminar, h\u1ecdc b\u1ed5ng, \u0111\u1ed3 \u00e1n doanh nghi\u1ec7p..."}
      />
      <SelectField
        label={"\u1ea8n / hi\u1ec7n"}
        name="status"
        options={[
          { value: "published", label: "\u0110\u00e3 xu\u1ea5t b\u1ea3n" },
          { value: "draft", label: "B\u1ea3n nh\u00e1p" },
        ]}
      />
    </>
  );
}

function SettingsFields({ settings }: { settings: AdminContentStore["settings"] }) {
  const [selectedPage, setSelectedPage] = useState("tai-nguyen");
  const currentImages = settings.pageHeroImages?.[selectedPage]?.length
    ? settings.pageHeroImages[selectedPage]
    : selectedPage === "tai-nguyen" && settings.resourceHeroImages?.length
      ? settings.resourceHeroImages
      : selectedPage === "tai-nguyen" && settings.resourceHeroImage
        ? [settings.resourceHeroImage]
        : [];
  const selectedPageLabel = heroPageOptions.find((page) => page.value === selectedPage)?.label ?? "Tài nguyên";

  return (
    <>
      <div className="rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-4">
        <p className="text-sm font-bold text-[#2E2E2E]">{"Ảnh hero theo từng mục"}</p>
        <p className="mt-2 text-sm leading-6 text-[#5A5A5A]">
          {"Chọn mục cần đổi ảnh, sau đó upload hoặc dán nhiều URL ảnh. Mỗi mục có carousel riêng."}
        </p>
      </div>
      <SelectField
        label={"Hiển thị ở mục"}
        name="heroPage"
        options={heroPageOptions}
        value={selectedPage}
        onChange={setSelectedPage}
        helperText={`Đang chỉnh ảnh hero cho mục ${selectedPageLabel}.`}
      />
      <ImageUploadField
        label={`Upload thêm ảnh nền cho ${selectedPageLabel}`}
        folder="page-heroes"
        name="resourceHeroImage"
      />
      <TextareaField
        key={selectedPage}
        label={"Danh sách ảnh carousel"}
        name="heroImages"
        rows={6}
        defaultValue={currentImages.join("\n")}
        placeholder={"Mỗi dòng là một URL ảnh. Upload ảnh mới ở trên rồi bấm Lưu, hệ thống sẽ thêm URL đó vào carousel của mục đang chọn."}
      />
    </>
  );
}

function ContentList({
  title,
  empty,
  items,
}: {
  title: string;
  empty: string;
  items: { title: string; meta: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-bold text-[#2E2E2E]">{title}</h3>
      <div className="mt-3 grid gap-3">
        {items.length ? (
          items.map((item) => (
            <article key={item.href} className="rounded-md border border-[#E6DDD0] bg-[#FBFAF8] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-[#2E2E2E]">{item.title}</p>
                  <p className="mt-1 text-sm text-[#5A5A5A]">{item.meta}</p>
                </div>
                <Link href={item.href} className="shrink-0 text-[#8B5A2B]" title="Xem trang">
                  <ExternalLink className="h-5 w-5" />
                </Link>
              </div>
            </article>
          ))
        ) : (
          <p className="rounded-md bg-[#FBFAF8] p-4 text-sm text-[#5A5A5A]">{empty}</p>
        )}
      </div>
    </div>
  );
}
