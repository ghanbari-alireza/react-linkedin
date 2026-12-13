import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "cn"
import type { ComponentProps } from "react"
import type { NavLink } from "./data"

interface Props {
  navLinks: NavLink[]
  className?: ComponentProps<"ul">["className"]
  handleLink?: () => void
}

export const NavLinks = ({ navLinks, className, handleLink }: Props) => {
  return (
    <ul className={cn("flex gap-2", className)}>
      {navLinks.map(({ label, target }) => (
        <li key={label}>
          <a
            onClick={handleLink}
            className={buttonVariants({ variant: "link" })}
            href={target}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}
