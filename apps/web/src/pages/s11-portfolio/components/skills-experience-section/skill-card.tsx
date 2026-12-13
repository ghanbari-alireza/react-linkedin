import type { Skill } from "./skill-list"

export const SkillCard = ({ icon, name }: Skill) => {
  return (
    <div className="object-fit flex aspect-square size-16 max-w-fit flex-col items-center justify-center gap-1">
      {icon}
      <span className="text-sm text-muted-foreground">{name}</span>
    </div>
  )
}
