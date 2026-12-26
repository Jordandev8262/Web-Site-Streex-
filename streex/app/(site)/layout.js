import NewsletterSignup from "@/components/NewsletterSignup";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import VisitorTracker from "@/components/VisitorTracker";

export default function SiteLayout({ children }) {
  return (
    <>
      <VisitorTracker />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <NewsletterSignup />
      <SiteFooter />
    </>
  );
}
