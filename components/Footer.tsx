import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { routes, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-[#151A16] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-xl font-black">{site.fullName}</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/70">{site.description}</p>
          <div className="mt-6 grid gap-3 text-sm text-white/75">
            <p className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-[#C77B30]" /> {site.address}</p>
            <p className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-[#C77B30]" /> {site.phone}</p>
            <p className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-[#C77B30]" /> {site.email}</p>
          </div>
        </div>
        <div>
          <p className="font-bold">Điều hướng</p>
          <nav className="mt-4 grid gap-2">
            {routes.slice(0, 5).map((route) => (
              <Link key={route.href} href={route.href} className="text-sm text-white/70 hover:text-white">
                {route.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <p className="font-bold">Tuyển sinh & hợp tác</p>
          <nav className="mt-4 grid gap-2">
            {routes.slice(5).map((route) => (
              <Link key={route.href} href={route.href} className="text-sm text-white/70 hover:text-white">
                {route.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-sm text-white/55 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© 2026 {site.fullName}. Prototype truyền thông tuyển sinh.</p>
          <p>Facebook · YouTube · Zalo</p>
        </div>
      </div>
    </footer>
  );
}
