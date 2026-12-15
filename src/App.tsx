import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ActiveTreatmentsSection } from './components/ActiveTreatmentsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { CommonProblemsSection } from './components/CommonProblemsSection';
import { ProcessSection } from './components/ProcessSection';
import { ProminentCtaSection } from './components/ProminentCtaSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { TreatmentOptionsSection } from './components/TreatmentOptionsSection';
import { SecondaryCtaSection } from './components/SecondaryCtaSection';
import { ClinicLocationSection } from './components/ClinicLocationSection';
import { DoctorsSection } from './components/DoctorsSection';
import { AppointmentSection } from './components/AppointmentSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A2B2E]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ActiveTreatmentsSection />
        <WhyChooseSection />
        <CommonProblemsSection />
        <ProcessSection />
        <ProminentCtaSection />
        <BeforeAfterSection />
        <TreatmentOptionsSection />
        <SecondaryCtaSection />
        <ClinicLocationSection />
        <DoctorsSection />
        <AppointmentSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
