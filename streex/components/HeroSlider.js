"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const backgroundImages = [
  "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
];

export default function HeroSlider() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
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
              transform: index === currentImageIndex ? "scale(1.1)" : "scale(1)",
            }}
          />
        </div>
      ))}
      {/* Propre dégradé Rouge et Noir */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(248,2,4,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/50 via-[#0a0a0a]/80 to-[#0a0a0a]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(248,2,4,0.1),transparent_40%)]" />
    </>
  );
}
