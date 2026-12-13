import React from "react"

import {
  FaCss3Alt,
  FaGitAlt,
  FaHtml5,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa"
import { SiFlutter, SiMongodb, SiTailwindcss } from "react-icons/si"
import { SkillCard } from "./skill-card"

export interface Skill {
  name: string
  icon: React.ReactNode
}

const skills: Skill[] = [
  { name: "React", icon: <FaReact className="size-8 text-blue-500" /> },
  { name: "HTML5", icon: <FaHtml5 className="size-8 text-orange-600" /> },
  { name: "CSS3", icon: <FaCss3Alt className="size-8 text-blue-600" /> },
  { name: "Node.js", icon: <FaNodeJs className="size-8 text-green-600" /> },
  { name: "Python", icon: <FaPython className="size-8 text-yellow-500" /> },
  { name: "Flutter", icon: <SiFlutter className="size-8 text-blue-400" /> },
  { name: "MongoDB", icon: <SiMongodb className="size-8 text-green-700" /> },
  {
    name: "Tailwind",
    icon: <SiTailwindcss className="size-8 text-cyan-500" />,
  },
  { name: "Git", icon: <FaGitAlt className="size-8 text-red-500" /> },
]
export const SkillList = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Skills</h2>
      <div className="grid grid-cols-4 gap-4">
        {skills.map((skill) => (
          <SkillCard key={skill.name} {...skill} />
        ))}
      </div>
    </div>
  )
}
