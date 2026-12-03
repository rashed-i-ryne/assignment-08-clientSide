import { HeroBanner } from "@/components/home/HeroBanner";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { RecentEventsSection } from "@/components/home/RecentEventsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export default function HomePage() {
  return (
    <main>
      <HeroBanner />
      <FeaturesSection />
      <RecentEventsSection />
      <GallerySection />
      <NewsletterSection />
    </main>
  );
}