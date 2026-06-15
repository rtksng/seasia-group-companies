import BenefitsSection from "@/components/organisms/BenefitsSection";
import ContactForm from "@/components/organisms/ContactFrom";
import PartnerHero from "@/components/organisms/PartnerHero";
export default function Home() {
  return (
    <main >
      <PartnerHero />
      <BenefitsSection />
      <ContactForm />
    </main>
  );
}
