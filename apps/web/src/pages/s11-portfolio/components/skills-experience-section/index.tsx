import { SectionHeader } from "../../shared/section-header"
import { Section } from "../section"
import { SkillList } from "./skill-list"

export const SkillsExperienceSection = () => {
  return (
    <Section id="skills" className="space-y-8">
      <SectionHeader
        title="skills & experience"
        description="what i do & where i've been"
      />
      <Content />
    </Section>
  )
}

const Content = () => (
  <div className="grid grid-cols-1 gap-8 space-y-4 md:grid-cols-2">
    <SkillList />
  </div>
)
