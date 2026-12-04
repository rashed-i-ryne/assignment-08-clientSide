import { Suspense } from "react";
import { EventTypeBar } from "@/components/home/EventTypeBar";
import { HeroBanner } from "@/components/home/HeroBanner";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { RecentEventsSection } from "@/components/home/RecentEventsSection";
import { GallerySection } from "@/components/home/GallerySection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

const HomePage = () => {
  return (
    <main>
      <Suspense fallback={null}>
        <EventTypeBar />
      </Suspense>
      <HeroBanner />
      <FeaturesSection />
      <Suspense fallback={null}>
        <RecentEventsSection />
      </Suspense>
      <GallerySection />
      <NewsletterSection />
    </main>
  );
};

export default HomePage;