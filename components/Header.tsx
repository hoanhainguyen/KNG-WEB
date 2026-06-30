import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { MobileMenu } from "@/components/MobileMenu";
import { routes, site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E6DDD0] bg-white/95 backdrop-blur">
      <div className="hidden border-b border-[#EFE6DA] bg-[#F5EFE6] md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-end gap-5 px-4 text-xs font-semibold text-[#4A2C1A] sm:px-6 lg:px-8">
          <Link href="/tuyen-sinh">Dành cho học sinh</Link>
          <Link href="/dao-tao">Dành cho sinh viên</Link>
          <Link href="/doanh-nghiep">Dành cho doanh nghiệp</Link>
          <Link href="/#tai-nguyen">Tài nguyên kỹ thuật</Link>
        </div>
      </div>
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#4A2C1A] text-sm font-black text-white">
            KG
          </span>
          <span>
            <span className="block text-sm font-black uppercase text-[#4A2C1A]">
              {site.name}
            </span>
            <span className="block text-xs text-[#6B6B6B]">Wood & Interior Technology</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {routes.slice(1, 8).map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-[#2E2E2E] transition hover:bg-[#F5EFE6] hover:text-[#4A2C1A]"
            >
              {route.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <ButtonLink href="/tuyen-sinh">Đăng ký tư vấn</ButtonLink>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
