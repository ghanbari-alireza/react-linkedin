import { useMemo, useState } from "react"
import { projects } from "../../data/projects"
import { Section } from "../section"
import { ProjectList } from "./project-list"
import { ProjectFilters } from "./project-filters"
import { SectionHeader } from "../../shared/section-header"

export const ProjectsSection = () => {
  return (
    <Section id="projects" className="space-y-4">
      <SectionHeader title="my work" description="featured projects" />
      <Content />
    </Section>
  )
}

const Content = () => {
  const [filter, setFilter] = useState<string>("all")
  const filters = useMemo(
    () => ["all", ...new Set(projects.map((project) => project.type))],
    []
  )
  const newProjects = useMemo(() => {
    return filter === "all"
      ? projects
      : projects.filter((project) => project.type === filter)
  }, [filter])

  return (
    <div className="space-y-4">
      <ProjectFilters filters={filters} filter={filter} setFilter={setFilter} />
      <ProjectList projects={newProjects} />
    </div>
  )
}
