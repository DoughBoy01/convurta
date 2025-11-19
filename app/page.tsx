import { Navigation } from '@/components/ui/Navigation';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Footer } from '@/components/ui/Footer';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { ROICalculator } from '@/components/sections/ROICalculator';
import { DemoSimulator } from '@/components/sections/DemoSimulator';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { AutomationShowcase } from '@/components/sections/AutomationShowcase';

export default function Home() {
  return (
    <>
      <Navigation />
      <ThemeToggle />

      <main className="w-full">
        <Hero />
        <Services />
        <ROICalculator />
        <DemoSimulator />
        <CaseStudies />
        <AutomationShowcase />
      </main>

      <Footer />
    </>
  );
}
