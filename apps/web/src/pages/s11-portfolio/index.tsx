import { useMemo } from "react"
import { ContactSection } from "./components/contact-section"
import { Hero } from "./components/hero"
import { Navbar } from "./components/navbar"
import { ProjectsSection } from "./components/projects-section"
import { RecommendationSection } from "./components/recommendations-section"
import { ScrollDots } from "./components/scroll-dots"
import { SkillsExperienceSection } from "./components/skills-experience-section"
import { ThemeProvider } from "./context/theme-provider"
import { navLinks } from "./components/navbar/shared/data"

export default function S11Portfolio() {
  const scrollDots = useMemo(() => navLinks.map((item) => item.target), [])
  return (
    <ThemeProvider>
      <main>
        <ScrollDots scrollDots={scrollDots} />
        <Navbar />
        <Hero />
        <ProjectsSection />
        <SkillsExperienceSection />
        <RecommendationSection />
        <ContactSection />
      </main>
    </ThemeProvider>
  )
}
