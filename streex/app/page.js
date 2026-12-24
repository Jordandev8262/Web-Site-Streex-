"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import SearchBar from "@/components/SearchBar";
import WorkGrid from "@/components/WorkGrid";
import VideoCarousel from "@/components/VideoCarousel";
import { categories, clients, faqs, plans, popular, quotes, services, steps, tools, trends, works } from "@/lib/data";

const backgroundImages = [
  "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
];

const chips = [
  "Identité de marque",
  "Campagnes paid",
  "Agents IA",
  "Sites de campagne",
  "SEO éditorial",
  "Direction artistique",
  "CRM",
  "Pilotage",
  "Social",
  "Lancements",
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <JsonLd data={faqSchema} />
      <section className="relative overflow-hidden bg-[#0a0a0a]">
        {/* Background Image Slider with Red/Black Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          {backgroundImages.map((img, index) => (
            <div
              key={img}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? "opacity-20" : "opacity-0"
              }`}
            >
              <Image
                src={img}
                alt=""
                fill
                priority={index === 0}
                className="object-cover scale-105 transition-transform duration-[10000ms] ease-linear grayscale"
                style={{
                  transform: index === currentImageIndex ? 'scale(1.1)' : 'scale(1)'
                }}
              />
            </div>
          ))}
          {/* Propre dégradé Rouge et Noir */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(248,2,4,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/50 via-[#0a0a0a]/80 to-[#0a0a0a]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(248,2,4,0.1),transparent_40%)]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[980px] px-4 pb-8 pt-14 text-center md:pt-24">
          <p className="inline-block rounded-full bg-streex/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white border border-streex/30 backdrop-blur-sm">
            Agence Streex
          </p>
          <h1 className="mx-auto mt-6 max-w-[16ch] text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-7xl leading-[1.1]">
            La plateforme créative de votre marque
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-xl font-medium">
            Communication digitale, marketing et intelligence artificielle. Une équipe pour diriger l’image, la croissance et les systèmes qui travaillent avec vous.
          </p>
          <div className="mx-auto mt-10 max-w-3xl text-left shadow-2xl shadow-streex/20 transition-transform hover:scale-[1.01]">
            <SearchBar />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-white/50">
            <span className="font-bold text-white/80">Recherches fréquentes</span>
            {popular.map((item) => (
              <Link key={item} href={`/recherche?q=${encodeURIComponent(item)}`} className="font-medium hover:text-streex transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
        <div className="relative z-10 overflow-hidden pb-12 pt-4">
          <div className="marquee-track flex w-max gap-3 px-4">
            {[...chips, ...chips].map((chip, index) => (
              <Link
                key={`${chip}-${index}`}
                href={`/recherche?q=${encodeURIComponent(chip)}`}
                className="rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-bold text-white/90 backdrop-blur-md transition-all hover:border-streex hover:bg-white/10 hover:shadow-lg hover:shadow-streex/10"
              >
                {chip}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-12 lg:px-8">
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-4">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group relative h-44 w-52 shrink-0 overflow-hidden rounded-3xl sm:h-52 sm:w-64"
            >
              <Image src={category.image} alt="" fill sizes="256px" className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity group-hover:opacity-90" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-lg font-bold tracking-tight">{category.title}</p>
                <p className="mt-1 text-sm text-white/70">{category.count}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">Tendances</h2>
            <p className="mt-2 text-base text-muted">Ce que les équipes nous demandent en ce moment.</p>
          </div>
          <Link href="/realisations" className="shrink-0 rounded-full bg-streex/10 px-4 py-2 text-sm font-bold text-streex transition-colors hover:bg-streex/20">
            Tout voir
          </Link>
        </div>
        <div className="no-scrollbar mt-6 flex gap-3 overflow-x-auto">
          {trends.map((trend) => (
            <Link
              key={trend}
              href={`/recherche?q=${encodeURIComponent(trend)}`}
              className="shrink-0 rounded-full bg-chip px-5 py-2.5 text-sm font-bold text-white/80 transition-all hover:bg-streex hover:text-white"
            >
              {trend}
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <WorkGrid items={works} />
        </div>
      </section>

      <VideoCarousel />

      <section className="border-y border-line bg-background py-12">
        <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-muted/60">Nos collaborateurs</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {clients.map((client) => (
              <span key={client} className="text-xl font-black tracking-tighter text-white/20 grayscale hover:grayscale-0 transition-all cursor-default">
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-24 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">Un seul endroit pour faire avancer la marque</h2>
          <p className="mt-5 text-lg text-muted">Choisissez le point de départ. L’équipe reste la même quand le sujet change d’échelle.</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="group relative overflow-hidden rounded-[2.5rem] border border-line bg-chip transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-streex/10">
              <div className="relative h-64">
                <Image src={service.image} alt="" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
              </div>
              <div className="p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-streex">{service.kicker}</p>
                <h3 className="mt-3 text-2xl font-bold text-white">{service.title}</h3>
                <p className="mt-3 text-base leading-7 text-muted">{service.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#101418] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,#f8020410,transparent_50%)]" />
        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-16 px-4 py-24 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">De l’idée au système, sans changer d’équipe</h2>
            <p className="mt-6 text-lg leading-8 text-white/60">
              On commence par le message. On enchaîne avec la diffusion. On automatise seulement ce qui a déjà fait ses preuves.
            </p>
            <Link href="/contact" className="mt-10 inline-flex h-14 items-center rounded-full bg-streex px-8 text-base font-bold text-white transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-streex/20">
              Construire le plan
            </Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((step) => (
              <li key={step.n} className="group rounded-[2rem] border border-white/10 bg-white/5 p-8 transition-colors hover:bg-white/[0.08]">
                <p className="text-sm font-black text-streex">{step.n}</p>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 text-base leading-7 text-white/50">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-24 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-white">Choisissez un levier</h2>
            <p className="mt-3 text-lg text-muted">Huit portes d’entrée. Le reste du dispositif se branche ensuite.</p>
          </div>
          <Link href="/services" className="hidden rounded-full border border-line px-6 py-2.5 text-sm font-bold text-white transition-all hover:border-streex hover:text-streex sm:inline">
            Toutes les expertises
          </Link>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => (
            <Link key={tool.title} href={tool.href} className="group rounded-3xl border border-line p-8 transition-all hover:border-streex hover:bg-streex/[0.02]">
              <h3 className="text-xl font-bold text-white group-hover:text-streex transition-colors">{tool.title}</h3>
              <p className="mt-3 text-base leading-7 text-muted">{tool.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-chip py-24">
        <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-4xl font-bold tracking-tight text-white">Fait avec Streex</h2>
              <p className="mt-3 max-w-2xl text-lg text-muted">Études de cas de démonstration. Elles montrent le type de chantier, pas des résultats clients publiés.</p>
            </div>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {works.slice(0, 3).map((item) => (
              <Link key={item.slug} href={`/realisations/${item.slug}`} className="group overflow-hidden rounded-[2.5rem] bg-background transition-all hover:shadow-2xl hover:shadow-streex/10">
                <div className="relative h-64">
                  <Image src={item.image} alt="" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <div className="p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-streex">{item.category}</p>
                  <h3 className="mt-3 text-2xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-base leading-7 text-muted">{item.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-24 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">Commencez simple. Élargissez quand c’est tenu.</h2>
          <p className="mt-5 text-lg text-muted">Trois façons de travailler ensemble. Le périmètre se fixe avant le démarrage.</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-[2.5rem] border p-6 transition-all sm:p-8 lg:p-10 ${
                plan.featured 
                  ? "border-streex bg-streex/[0.03] shadow-[0_32px_64px_-16px_rgba(248,2,4,0.15)] ring-1 ring-streex/20 lg:scale-[1.02]"
                : "border-line bg-chip hover:border-streex/30"
              }`}
            >
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <div className="mt-6 flex items-baseline gap-1">
                <p className="text-4xl font-black tracking-tight text-white">{plan.price}</p>
              </div>
              <p className="mt-2 text-sm font-medium text-muted">{plan.note}</p>
              <ul className="mt-8 flex-1 space-y-4">
                {plan.points.map((point) => (
                  <li key={point} className="flex gap-3 text-base">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-streex/10 text-[10px] font-bold text-streex">✓</span>
                    <span className="text-white/80">{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`mt-10 flex h-14 items-center justify-center rounded-full text-base font-bold transition-all hover:scale-[1.02] active:scale-[0.98] ${
                  plan.featured ? "bg-streex text-white shadow-lg shadow-streex/20" : "bg-white text-background"
                }`}
              >
                {plan.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-background py-24 border-t border-line">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-4 lg:grid-cols-3 lg:px-8">
          {quotes.map((quote) => (
            <figure key={quote.name} className="flex flex-col rounded-[2rem] bg-chip p-8 transition-all hover:bg-white/5">
              <blockquote className="flex-1 text-lg font-medium leading-8 text-white">“{quote.text}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-streex/10 flex items-center justify-center text-streex font-bold">
                  {quote.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-white">{quote.name}</p>
                  <p className="text-sm font-medium text-muted">{quote.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-24">
        <h2 className="text-center text-4xl font-bold tracking-tight text-white">Questions fréquentes</h2>
        <p className="mt-4 text-center text-lg text-muted">Tout ce qu&apos;il faut savoir avant de démarrer.</p>
        <div className="mt-12">
          <FaqList />
        </div>
      </section>
    </div>
  );
}
