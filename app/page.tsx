import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import About from "@/components/about";
import { Skills } from "@/components/skills";
import Projects from "@/components/projects";
import TestimonialSection from "@/components/testimonial";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import { fetchGitHubProjects } from "@/lib/github";
import { getContactInfo, getSocialLinks, getCompanyInfo } from "@/lib/config";

export default async function Home() {
  const projects = await fetchGitHubProjects();
  const contactInfo = getContactInfo();
  const socialLinks = getSocialLinks();
  const companyInfo = getCompanyInfo();

  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero socialLinks={socialLinks} contactInfo={contactInfo} />
      <About />
      <Skills />
      <Projects projects={projects} />
      <div className="bg-black">
        <TestimonialSection />
      </div>
      <Contact contactInfo={contactInfo} companyInfo={companyInfo} />
      <Footer
        socialLinks={socialLinks}
        contactInfo={contactInfo}
        companyInfo={companyInfo}
      />
    </main>
  );
}
