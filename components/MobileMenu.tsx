"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { routes } from "@/lib/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E6DDD0] bg-white text-[#4A2C1A]"
        aria-label={open ? "Đóng menu" : "Mở menu"}
        title={open ? "Đóng menu" : "Mở menu"}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open ? (
        <div className="absolute left-0 right-0 top-full border-t border-[#E6DDD0] bg-white px-4 py-4 shadow-lg">
          <nav className="grid gap-2">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-semibold text-[#2E2E2E] hover:bg-[#F5EFE6]"
              >
                {route.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
