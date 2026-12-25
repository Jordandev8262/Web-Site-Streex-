// Configuration SEO centrale du site.
// Définissez NEXT_PUBLIC_SITE_URL en production (ex : https://www.streex.agency).
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.streex.agency"
).replace(/\/+$/, "");

export const siteName = "Streex";

export const siteTagline =
  "Agence de communication digitale, marketing et intelligence artificielle";

export const siteDescription =
  "Streex est une agence de communication digitale, marketing et intelligence artificielle. Marque, acquisition et systèmes, menés par la même équipe.";

export const siteEmail = "contactstreex@gmail.com";

export const siteKeywords = [
  "agence de communication",
  "agence marketing",
  "agence intelligence artificielle",
  "communication digitale",
  "branding",
  "identité visuelle",
  "campagnes publicitaires",
  "SEO",
  "Streex",
  "Kinshasa",
];

export const socialLinks = [
  "https://www.facebook.com/profile.php?id=61595915665016",
  "https://www.tiktok.com",
  "https://www.x.com",
  "https://www.instagram.com",
  "https://www.linkedin.com",
  "https://www.youtube.com",
];

// Balises Open Graph par défaut pour une page donnée.
export function pageOpenGraph({ title, description, path }) {
  return {
    type: "website",
    title,
    description,
    url: path,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteName} — ${siteTagline}`,
      },
    ],
  };
}

