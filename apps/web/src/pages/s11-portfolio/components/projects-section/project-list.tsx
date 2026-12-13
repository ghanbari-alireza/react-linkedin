import type { Project } from "@/pages/s11-portfolio/data/projects"
import { ProjectCard } from "./project-card"
interface Props {
  projects: Project[]
}
export const ProjectList = ({ projects }: Props) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </div>
  )
}
