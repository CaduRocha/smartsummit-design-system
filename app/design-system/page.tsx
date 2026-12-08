import { Shell } from "./_sections/Shell";
import { Hero } from "./_sections/Hero";
import { BrandIdentity, ColorSystem, Typography } from "./_sections/Foundations";
import { BrandElements } from "./_sections/BrandElements";
import { Setas } from "./_sections/Setas";
import { Buttons, Cards, Forms, NavigationSection } from "./_sections/Components";
import { BackgroundEffects, DarkSurfaces, Gradients, LightSurfaces } from "./_sections/Surfaces";
import { HeroesSection } from "./_sections/Heroes";
import { ScrollMarqueeSection, SpeakerCardsSection, SpeakerStageSection, TerritoriesSection } from "./_sections/Blocks";
import { Experience3D, Footer, ResponsivePreview } from "./_sections/Experience";
import { MotionGallery } from "./_sections/MotionSystem";

export default function DesignSystemPage() {
  return (
    <Shell>
      <Hero />
      <BrandIdentity />
      <BrandElements />
      <Setas />
      <ColorSystem />
      <Typography />
      <Buttons />
      <Cards />
      <SpeakerCardsSection />
      <TerritoriesSection />
      <Forms />
      <NavigationSection />
      <HeroesSection />
      <SpeakerStageSection />
      <ScrollMarqueeSection />
      <LightSurfaces />
      <DarkSurfaces />
      <Gradients />
      <BackgroundEffects />
      <MotionGallery />
      <Experience3D />
      <ResponsivePreview />
      <Footer />
    </Shell>
  );
}
