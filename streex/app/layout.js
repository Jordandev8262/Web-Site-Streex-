import { Plus_Jakarta_Sans } from "next/font/google";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Streex — Communication, marketing et intelligence artificielle",
    template: "%s · Streex",
  },
  description:
    "Streex est une agence de communication digitale, marketing et intelligence artificielle. Marque, acquisition et systèmes, menés par la même équipe.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
