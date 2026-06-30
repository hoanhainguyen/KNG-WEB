import type { Partner } from "@/types/content";
import Image from "next/image";

export function PartnerLogo({ partner }: { partner: Partner }) {
  return (
    <article className="rounded-md border border-[#E6DDD0] bg-white p-5">
      {partner.logo ? (
        <div className="relative h-20 overflow-hidden rounded-md bg-[#F5EFE6]">
          <Image
            src={partner.logo}
            alt={partner.name}
            fill
            sizes="320px"
            className="object-contain p-4"
          />
        </div>
      ) : (
        <div className="flex h-20 items-center justify-center rounded-md bg-[#F5EFE6] px-3 text-center text-lg font-black text-[#4A2C1A]">
          {partner.name}
        </div>
      )}
      <p className="mt-4 text-sm font-semibold text-[#2E2E2E]">{partner.field}</p>
      <p className="mt-2 text-sm leading-6 text-[#5A5A5A]">{partner.cooperation}</p>
      {partner.website ? (
        <a
          href={partner.website}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex text-sm font-bold text-[#8B5A2B] hover:text-[#4A2C1A]"
        >
          {"Xem website"}
        </a>
      ) : null}
    </article>
  );
}
