import { useMobileView } from "../../hooks/use-mobile-view"
import { navLinks } from "./shared/data"
import { DesktopView } from "./desktop-view"
import { Logo } from "./logo"
import { MobileView } from "./mobile-view"
import type React from "react"

export const Navbar = () => {
  const isMobile = useMobileView()

  console.log(isMobile)
  return (
    <header
      style={
        {
          "--header-height": "3rem",
        } as React.CSSProperties
      }
      className="fixed inset-x-0 top-0 h-(--header-height) border-b z-50"
    >
      <nav className="flex h-full items-center justify-between gap-4 bg-muted/30 px-4 shadow backdrop-blur-sm">
        <Logo />
        {isMobile ? <MobileView /> : <DesktopView navLinks={navLinks} />}
      </nav>
    </header>
  )
}
