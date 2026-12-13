import { Button } from "@workspace/ui/components/button"
import { useTheme } from "../../../context/theme-provider"
import { Moon, Sun } from "lucide-react"

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()
  return (
    <Button
      onClick={toggleTheme}
      variant={"ghost"}
      size={"icon"}
      className="group"
    >
      {theme === "light" ? (
        <Moon />
      ) : (
        <Sun className="transition-transform ease-in-out group-active:rotate-180" />
      )}
    </Button>
  )
}
