import { Button } from "@workspace/ui/components/button"
import { Menu, X } from "lucide-react"

interface Props {
  openMenu: boolean
  toggleMenu: () => void
}

export const ToggleMenu = ({ openMenu, toggleMenu }: Props) => {
  return (
    <Button onClick={toggleMenu} variant={"ghost"} size={"icon"}>
      {openMenu ? <X /> : <Menu />}
    </Button>
  )
}
