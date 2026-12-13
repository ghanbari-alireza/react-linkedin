import { useState } from "react"
import { ToggleMenu } from "./toggle-menu"
import { NavLinks } from "../shared/nav-links"
import { navLinks } from "../shared/data"
import { ThemeToggle } from "../shared/theme-toggle"

export const MobileView = () => {
  const [openMenu, setOpenMenu] = useState<boolean>(false)

  const toggleMenu = () => setOpenMenu((prev) => !prev)
  return (
    <div className="">
      <ToggleMenu openMenu={openMenu} toggleMenu={toggleMenu} />

      {openMenu && (
        <div className="absolute inset-x-0 top-(--header-height) border-b bg-muted">
          <div className="space-y-2 py-2">
            <NavLinks
              handleLink={() => setOpenMenu(false)}
              className="flex-col"
              navLinks={navLinks}
            />
            <ThemeToggle />
          </div>
        </div>
      )}
    </div>
  )
}
