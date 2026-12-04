import { getConfirmedTrainers } from "@/data/trainers";
import { buildMetadata, SITE_NAME } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { KalaJourney } from "@/components/sections/KalaJourney";
import { CraftDiscovery } from "@/components/sections/CraftDiscovery";
import { LearningMethod } from "@/components/sections/LearningMethod";
import { EditorialStory } from "@/components/sections/EditorialStory";
import { MADE_AT_KALA_READY, MadeAtKala } from "@/components/sections/MadeAtKala";
import { FirstBatch, firstBatchReady } from "@/components/sections/FirstBatch";
import { HomeGallery, homeGalleryReady } from "@/components/sections/HomeGallery";
import { Faculty } from "@/components/sections/Faculty";
import { CareerDirections } from "@/components/sections/CareerDirections";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { EnquirySection } from "@/components/sections/EnquirySection";

export const metadata = buildMetadata({
  title: `${SITE_NAME} — Craft Your Confidence`,
  path: "/",
  absoluteTitle: true,
});

// A visual narrative rather than a brochure: arrive (hero) → believe (statement) →
// choose a craft → understand how it's taught → see the people and the work → see where
// it leads → act. Backgrounds alternate cream / white with exactly one wine band (the
// closing CTA), and no two consecutive sections share a layout.
export default function Home() {
  // Backgrounds alternate, and four of the sections below only appear once their
  // photographs or people exist — so rather than hard-coding the rhythm, the page asks each
  // optional section whether it will render and gives career directions whichever ground
  // differs from whatever actually ends up above it.
  //
  // EditorialStory (white) is the last section that is always present. After it:
  const groundAbove = [
    [homeGalleryReady(), "cream"],
    [firstBatchReady(), "white"],
    [MADE_AT_KALA_READY, "cream"],
    [getConfirmedTrainers().length > 0, "white"],
  ].reduce<string>((ground, [present, tone]) => (present ? (tone as string) : ground), "white");

  return (
    <main className="flex-1">
      <Hero />
      <KalaJourney />
      <CraftDiscovery />
      <LearningMethod />
      <EditorialStory />
      <HomeGallery />
      <FirstBatch />
      <MadeAtKala />
      <Faculty />
      <CareerDirections tone={groundAbove === "white" ? "cream" : "white"} />
      <FinalCTA />
      <EnquirySection />
    </main>
  );
}
