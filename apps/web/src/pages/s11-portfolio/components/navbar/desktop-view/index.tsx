import type { NavLink } from "../shared/data";
import { NavLinks } from "../shared/nav-links"
import { ThemeToggle } from "../shared/theme-toggle"

export const DesktopView = ({ navLinks }: { navLinks: NavLink[] }) => {
  return (
    <div className="flex items-center gap-2">
      <NavLinks navLinks={navLinks} />
      <ThemeToggle />
    </div>
  )
}
