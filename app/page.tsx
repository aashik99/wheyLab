import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { SignatureShakes } from "@/components/home/SignatureShakes";
import { WhyWheyLab } from "@/components/home/WhyWheyLab";
import { Testimonials } from "@/components/home/Testimonials";
import { AppDownload } from "@/components/home/AppDownload";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <SignatureShakes />
      <WhyWheyLab />
      <Testimonials />
      <AppDownload />
    </>
  );
}
