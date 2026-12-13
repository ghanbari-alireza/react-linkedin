export interface NavLink {
  label: string
  target: string
}



export const navLinks: NavLink[] = [
  { label: "Home", target: "#hero" },
  { label: "Work", target: "#projects" },
  {
    label: "Skils",
    target: "#skills",
  },
  {
    label: "Testimonials",
    target: "#recommendations",
  },
  {
    label: "contact",
    target: "#contact",
  },
]
