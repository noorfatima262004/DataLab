import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { IndustriesSection } from "@/components/industries-section"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { WhyChooseUsSection } from "@/components/why-choose-us-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { FeaturedSection } from "@/components/featured-section"
import TechStack from "@/components/TechStack"
import { Navigation } from "@/components/navigation"
import { Element } from "react-scroll"


export default function HomePage() {
   return (
    <main className="min-h-screen">
      <Navigation />
      <section id="home"><HeroSection /></section>
      <section id="services"><ServicesSection /></section>
      <section id="features"><FeaturedSection /></section>
      <section id="industries"><IndustriesSection /></section>
      <section id="case-studies"><CaseStudiesSection /></section>
      <section id="why-us"><WhyChooseUsSection /></section>
      <section id="tech-stack"><TechStack /></section>
      <section id="testimonials"><TestimonialsSection /></section>
      <section id="cta"><CTASection /></section>
      <Footer />
    </main>
  )
}
