"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { videos } from "@/lib/data";

export default function VideoCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const index = Math.round(scrollLeft / clientWidth);
      setActiveIndex(index);
    }
  };

  const scrollTo = (index) => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      scrollRef.current.scrollTo({
        left: index * clientWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
        <div className="mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            Nos dernières productions
          </h2>
          <p className="mt-4 text-lg text-muted">
            Des récits visuels qui marquent les esprits.
          </p>
        </div>

        <div className="relative group">
          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="no-scrollbar flex min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto pb-8"
          >
            {videos.map((video, index) => (
              <div
                key={video.id}
                className="relative min-w-full snap-center aspect-[16/9] overflow-hidden rounded-[2.5rem] border border-line bg-chip md:min-w-[85%] lg:min-w-[70%]"
              >
                <Image
                  src={video.image}
                  alt={video.title}
                  fill
                  quality={90}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 85vw, 70vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                
                {/* Overlay with Content */}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-5 sm:p-8 md:p-12">
                  <div className="max-w-2xl">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/60 mb-3">
                      {video.kicker}
                    </p>
                    <h3 className="mb-4 text-2xl font-bold text-white sm:text-3xl md:text-5xl">
                      {video.title}
                    </h3>
                    <p className="text-base md:text-lg text-white/80 mb-8 line-clamp-3 md:line-clamp-none">
                      {video.description}
                    </p>
                    <Link
                      href={video.videoUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md px-6 py-3 text-sm font-bold text-white transition-all border border-white/10"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Regarder la vidéo
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="mt-8 flex justify-center gap-3">
            {videos.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === index ? "w-8 bg-streex" : "w-1.5 bg-white/20"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Side Peek Indicators (Visual only) */}
          <div className="absolute top-1/2 -left-4 -translate-y-1/2 hidden lg:block opacity-0 group-hover:opacity-100 transition-opacity">
             <button 
                onClick={() => scrollTo(Math.max(0, activeIndex - 1))}
                className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white"
             >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                   <path d="M15 18l-6-6 6-6" />
                </svg>
             </button>
          </div>
          <div className="absolute top-1/2 -right-4 -translate-y-1/2 hidden lg:block opacity-0 group-hover:opacity-100 transition-opacity">
             <button 
                onClick={() => scrollTo(Math.min(videos.length - 1, activeIndex + 1))}
                className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white"
             >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                   <path d="M9 18l6-6-6-6" />
                </svg>
             </button>
          </div>
        </div>
      </div>
    </section>
  );
}
