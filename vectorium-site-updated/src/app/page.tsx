import { Benefits } from "@/components/Benefits";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { IncludedServices } from "@/components/IncludedServices";
import { Pricing } from "@/components/Pricing";
import { StudentLeadForm } from "@/components/StudentLeadForm";
import { Subjects } from "@/components/Subjects";
import { TutorCards } from "@/components/TutorCards";
import { TrustDetails } from "@/components/TrustDetails";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StudentLeadForm />
        <HowItWorks />
        <Subjects />
        <Benefits />
        <TrustDetails />
        <TutorCards />
        <Pricing />
        <IncludedServices />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
