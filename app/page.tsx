
import Header from "@/src/components/layout/Header";
import Footer from "@/src/components/layout/Footer";
import AppShowcase from "@/src/components/sections/AppShowcase";
import FAQ from "@/src/components/sections/FAQ";
import Hero from "@/src/components/sections/Hero";
import PlansCTA from "@/src/components/sections/PlansCTA";
import SolutionsOverview from "@/src/components/sections/SolutionsOverview";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SolutionsOverview />
        <AppShowcase />
        <PlansCTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
