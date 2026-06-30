import { HeroCarouselBackground } from "@/components/HeroCarouselBackground";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  images?: string[];
};

export function PageHero({ eyebrow, title, description, image, images }: PageHeroProps) {
  const heroImages = images?.length ? images : image ? [image] : [];

  return (
    <section className="relative overflow-hidden bg-[#17211A] py-24 text-white md:py-28">
      <HeroCarouselBackground images={heroImages} title={title} />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,26,20,0.95),rgba(18,26,20,0.62),rgba(15,118,110,0.24))]" />
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-[linear-gradient(90deg,#8B5A2B,#C77B30,#0F766E,#6B7A40)]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="inline-flex rounded-full border border-white/20 bg-white/12 px-4 py-2 text-sm font-semibold uppercase text-[#FFE2B7] backdrop-blur">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/86">{description}</p>
      </div>
    </section>
  );
}
