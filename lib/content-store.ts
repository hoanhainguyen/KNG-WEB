import "server-only";

import { promises as fs } from "fs";
import path from "path";
import { news } from "@/data/news";
import { partners } from "@/data/partners";
import { projects } from "@/data/projects";
import { createSlug } from "@/lib/slug";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import type {
  AdmissionLead,
  ContentStore,
  NewsPost,
  Partner,
  SiteSettings,
  StudentProject,
} from "@/types/content";

const storePath = path.join(process.cwd(), "content", "content-store.json");

const emptyStore: ContentStore = {
  posts: [],
  projects: [],
  partners: [],
  leads: [],
  settings: {},
  updatedAt: new Date(0).toISOString(),
};

export const postSections = [
  { value: "hoat-dong", label: "Hoạt động" },
  { value: "nghien-cuu", label: "Nghiên cứu" },
  { value: "tuyen-sinh", label: "Tuyển sinh" },
  { value: "doanh-nghiep", label: "Doanh nghiệp" },
] as const;

function normalizeSection(value: unknown): NonNullable<NewsPost["section"]> {
  const section = String(value ?? "").trim();

  if (section === "nghien-cuu" || section === "tuyen-sinh" || section === "doanh-nghiep") {
    return section;
  }

  return "hoat-dong";
}

function normalizePlacement(value: unknown): NonNullable<NewsPost["placement"]> {
  const placement = String(value ?? "").trim();

  if (
    placement === "hop-tac" ||
    placement === "doi-tac" ||
    placement === "tuyen-dung" ||
    placement === "dat-hang-nghien-cuu"
  ) {
    return placement;
  }

  return "tong-quan";
}

async function ensureStoreFile() {
  await fs.mkdir(path.dirname(storePath), { recursive: true });

  try {
    await fs.access(storePath);
  } catch {
    await fs.writeFile(storePath, JSON.stringify(emptyStore, null, 2), "utf8");
  }
}

export async function readContentStore(): Promise<ContentStore> {
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const [postsResult, projectsResult, partnersResult, settingsResult] = await Promise.all([
      supabase
        .from("posts")
        .select("title, slug, category, section, placement, published_date, summary, image, content, author, status")
        .order("published_date", { ascending: false }),
      supabase
        .from("student_projects")
        .select("title, slug, category, student, advisor, material, technology, project_year, description, image")
        .order("created_at", { ascending: false }),
      supabase
        .from("partners")
        .select("name, slug, field, cooperation, logo, website, status, display_order")
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false }),
      supabase
        .from("site_settings")
        .select("value")
        .eq("key", "global")
        .maybeSingle(),
    ]);

    if (postsResult.error || projectsResult.error || partnersResult.error || settingsResult.error) {
      console.error(
        "Supabase content read failed",
        postsResult.error || projectsResult.error || partnersResult.error || settingsResult.error,
      );
    } else {
      const posts: NewsPost[] = (postsResult.data ?? []).map((post) => ({
        title: post.title,
        slug: post.slug,
        category: post.category,
        section: normalizeSection(post.section),
        placement: normalizePlacement(post.placement),
        date: post.published_date,
        summary: post.summary,
        image: post.image,
        content: post.content ?? [],
        author: post.author,
        status: post.status,
      }));

      const storedProjects: StudentProject[] = (projectsResult.data ?? []).map((project) => ({
        title: project.title,
        slug: project.slug,
        category: project.category,
        student: project.student,
        advisor: project.advisor,
        material: project.material,
        technology: project.technology,
        year: project.project_year,
        description: project.description,
        image: project.image,
      }));

      const storedPartners: Partner[] = (partnersResult.data ?? []).map((partner) => ({
        name: partner.name,
        slug: partner.slug,
        field: partner.field,
        cooperation: partner.cooperation,
        logo: partner.logo,
        website: partner.website,
        status: partner.status,
        order: partner.display_order,
      }));

      return {
        posts,
        projects: storedProjects,
        partners: storedPartners,
        leads: [],
        settings: normalizeSiteSettings(settingsResult.data?.value),
        updatedAt: new Date().toISOString(),
      };
    }
  }

  await ensureStoreFile();

  try {
    const raw = await fs.readFile(storePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<ContentStore>;

    return {
      posts: Array.isArray(parsed.posts)
        ? parsed.posts.map((post) => ({
            ...post,
            section: normalizeSection(post.section),
            placement: normalizePlacement(post.placement),
          }))
        : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      partners: Array.isArray(parsed.partners) ? parsed.partners.map(normalizePartner) : [],
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      settings: normalizeSiteSettings(parsed.settings),
      updatedAt: parsed.updatedAt ?? new Date(0).toISOString(),
    };
  } catch {
    return emptyStore;
  }
}

export async function writeContentStore(store: ContentStore) {
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const postsPayload = store.posts.map((post) => ({
      title: post.title,
      slug: post.slug,
      category: post.category,
      section: normalizeSection(post.section),
      placement: normalizePlacement(post.placement),
      published_date: post.date,
      summary: post.summary,
      image: post.image,
      content: post.content ?? [],
      author: post.author ?? "Ban truyền thông ngành",
      status: post.status ?? "published",
    }));

    const projectsPayload = store.projects.map((project) => ({
      title: project.title,
      slug: project.slug,
      category: project.category,
      student: project.student,
      advisor: project.advisor,
      material: project.material,
      technology: project.technology,
      project_year: project.year,
      description: project.description,
      image: project.image,
    }));

    const partnersPayload = store.partners.map((partner, index) => ({
      name: partner.name,
      slug: partner.slug || createSlug(partner.name),
      field: partner.field,
      cooperation: partner.cooperation,
      logo: partner.logo ?? "",
      website: partner.website ?? "",
      status: partner.status ?? "published",
      display_order: partner.order ?? index,
    }));
    const settingsPayload = {
      key: "global",
      value: normalizeSiteSettings(store.settings),
    };

    const [postsResult, projectsResult, partnersResult, settingsResult] = await Promise.all([
      postsPayload.length
        ? supabase.from("posts").upsert(postsPayload, { onConflict: "slug" })
        : Promise.resolve({ error: null }),
      projectsPayload.length
        ? supabase.from("student_projects").upsert(projectsPayload, { onConflict: "slug" })
        : Promise.resolve({ error: null }),
      partnersPayload.length
        ? supabase.from("partners").upsert(partnersPayload, { onConflict: "slug" })
        : Promise.resolve({ error: null }),
      supabase.from("site_settings").upsert(settingsPayload, { onConflict: "key" }),
    ]);

    if (postsResult.error || projectsResult.error || partnersResult.error || settingsResult.error) {
      throw postsResult.error || projectsResult.error || partnersResult.error || settingsResult.error;
    }

    return;
  }

  await ensureStoreFile();
  await fs.writeFile(
    storePath,
    JSON.stringify({ ...store, updatedAt: new Date().toISOString() }, null, 2),
    "utf8",
  );
}

export async function getPublishedPosts(section?: NewsPost["section"]) {
  const store = await readContentStore();
  const storedPosts = store.posts.filter((post) => {
    if (post.status === "draft") {
      return false;
    }

    return section ? normalizeSection(post.section) === section : true;
  });
  const seededPosts = news
    .map((post) => ({ ...post, section: post.section ?? "hoat-dong" }))
    .filter((post) => (section ? post.section === section : true));

  return [...storedPosts, ...seededPosts].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPublishedProjects() {
  const store = await readContentStore();

  return [...store.projects, ...projects];
}

export async function getPublishedPartners() {
  const store = await readContentStore();
  const storedPartners = store.partners.filter((partner) => partner.status !== "draft");
  const seenSlugs = new Set<string>();

  return [...storedPartners, ...partners]
    .map(normalizePartner)
    .filter((partner) => {
      const slug = partner.slug ?? createSlug(partner.name);

      if (seenSlugs.has(slug)) {
        return false;
      }

      seenSlugs.add(slug);
      return true;
    })
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

export async function getSiteSettings() {
  const store = await readContentStore();

  return normalizeSiteSettings(store.settings);
}

export function normalizeSiteSettings(input: unknown): SiteSettings {
  if (!input || typeof input !== "object") {
    return {};
  }

  const settings = input as Partial<SiteSettings> & {
    heroImages?: string[] | string;
    heroPage?: string;
    resourceHeroImages?: string[] | string;
  };
  const resourceHeroImage = String(settings.resourceHeroImage ?? "").trim();
  const resourceHeroImages = normalizeImageList(settings.resourceHeroImages);
  const images = [resourceHeroImage, ...resourceHeroImages].filter(Boolean);
  const pageHeroImages = normalizePageHeroImages(settings.pageHeroImages);

  if (images.length && !pageHeroImages["tai-nguyen"]?.length) {
    pageHeroImages["tai-nguyen"] = Array.from(new Set(images));
  }

  return {
    resourceHeroImage,
    resourceHeroImages: Array.from(new Set(images)),
    pageHeroImages,
  };
}

export function mergeSiteSettings(current: SiteSettings, input: unknown): SiteSettings {
  const existing = normalizeSiteSettings(current);

  if (!input || typeof input !== "object") {
    return existing;
  }

  const update = input as Partial<SiteSettings> & {
    heroImages?: string[] | string;
    heroPage?: string;
    resourceHeroImages?: string[] | string;
  };
  const heroPage = String(update.heroPage ?? "").trim();

  if (heroPage) {
    const uploadedImage = String(update.resourceHeroImage ?? "").trim();
    const imageList = normalizeImageList(update.heroImages ?? update.resourceHeroImages);
    const images = Array.from(new Set([uploadedImage, ...imageList].filter(Boolean)));

    return {
      ...existing,
      pageHeroImages: {
        ...(existing.pageHeroImages ?? {}),
        [heroPage]: images,
      },
      resourceHeroImage: heroPage === "tai-nguyen" ? uploadedImage : existing.resourceHeroImage,
      resourceHeroImages: heroPage === "tai-nguyen" ? images : existing.resourceHeroImages,
    };
  }

  return normalizeSiteSettings({
    ...existing,
    ...update,
    pageHeroImages: {
      ...(existing.pageHeroImages ?? {}),
      ...(normalizeSiteSettings(update).pageHeroImages ?? {}),
    },
  });
}

export function getHeroImages(settings: SiteSettings, page: string, fallbackImage: string) {
  const normalizedSettings = normalizeSiteSettings(settings);
  const images = normalizedSettings.pageHeroImages?.[page];

  if (images?.length) {
    return images;
  }

  if (page === "tai-nguyen" && normalizedSettings.resourceHeroImages?.length) {
    return normalizedSettings.resourceHeroImages;
  }

  return [fallbackImage];
}

function normalizePageHeroImages(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return {} as Record<string, string[]>;
  }

  return Object.entries(value).reduce<Record<string, string[]>>((result, [key, images]) => {
    const normalizedKey = String(key).trim();
    const normalizedImages = normalizeImageList(images);

    if (normalizedKey && normalizedImages.length) {
      result[normalizedKey] = Array.from(new Set(normalizedImages));
    }

    return result;
  }, {});
}

function normalizeImageList(value: unknown) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  return String(value ?? "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function normalizePartner(input: Partial<Partner>): Partner {
  const name = String(input.name ?? "").trim();

  return {
    name,
    slug: String(input.slug || createSlug(name)).trim(),
    field: String(input.field ?? "").trim(),
    cooperation: String(input.cooperation ?? "").trim(),
    logo: String(input.logo ?? "").trim(),
    website: String(input.website ?? "").trim(),
    status: input.status === "draft" ? "draft" : "published",
    order: Number.isFinite(Number(input.order)) ? Number(input.order) : 999,
  };
}

export function normalizePost(input: Partial<NewsPost>): NewsPost {
  const title = String(input.title ?? "").trim();
  const slug = createSlug(String(input.slug || title));

  return {
    title,
    slug,
    category: String(input.category ?? "Tin tức").trim(),
    section: normalizeSection(input.section),
    placement: normalizePlacement(input.placement),
    date: String(input.date || new Date().toISOString().slice(0, 10)),
    summary: String(input.summary ?? "").trim(),
    image:
      String(input.image ?? "").trim() ||
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=80",
    content: Array.isArray(input.content)
      ? input.content.map(String).filter(Boolean)
      : String(input.content ?? "")
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean),
    author: String(input.author ?? "Ban truyền thông ngành").trim(),
    status: input.status === "draft" ? "draft" : "published",
  };
}

export function normalizeProject(input: Partial<StudentProject>): StudentProject {
  const title = String(input.title ?? "").trim();
  const slug = createSlug(String(input.slug || title));

  return {
    title,
    slug,
    category: String(input.category ?? "Sản phẩm gỗ").trim(),
    student: String(input.student ?? "").trim(),
    advisor: String(input.advisor ?? "").trim(),
    material: String(input.material ?? "").trim(),
    technology: String(input.technology ?? "").trim(),
    year: String(input.year || new Date().getFullYear()),
    description: String(input.description ?? "").trim(),
    image:
      String(input.image ?? "").trim() ||
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1400&q=80",
  };
}

export function normalizeAdmissionLead(input: Partial<AdmissionLead>): AdmissionLead {
  return {
    fullName: String(input.fullName ?? "").trim(),
    phone: String(input.phone ?? "").trim(),
    email: String(input.email ?? "").trim(),
    school: String(input.school ?? "").trim(),
    province: String(input.province ?? "").trim(),
    interestedProgram: String(input.interestedProgram ?? "").trim(),
    message: String(input.message ?? "").trim(),
    source: String(input.source ?? "website").trim(),
    status: input.status ?? "new",
    createdAt: input.createdAt ?? new Date().toISOString(),
  };
}

export async function saveAdmissionLead(input: Partial<AdmissionLead>) {
  const lead = normalizeAdmissionLead(input);

  if (!lead.fullName || !lead.phone || !lead.email) {
    throw new Error("Thông tin tư vấn cần có họ tên, số điện thoại và email.");
  }

  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { error } = await supabase.from("admission_leads").insert({
      full_name: lead.fullName,
      phone: lead.phone,
      email: lead.email,
      school: lead.school,
      province: lead.province,
      interested_program: lead.interestedProgram,
      message: lead.message,
      source: lead.source,
      status: lead.status,
    });

    if (error) {
      throw error;
    }

    return lead;
  }

  const store = await readContentStore();
  await writeContentStore({ ...store, leads: [lead, ...store.leads] });

  return lead;
}
