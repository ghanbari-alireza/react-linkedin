import React, { createContext, useContext, useState } from "react"

type ThemeMode = "light" | "dark"

interface State {
  theme: ThemeMode
}

interface Action {
  toggleTheme: () => void
}

const ThemeContext = createContext<State & Action>({
  theme: "light",
  toggleTheme: () => {},
})

export const useTheme = () => useContext(ThemeContext)

const getInitialTheme = () =>
  (localStorage.getItem("theme") as ThemeMode) || "light"

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme())

  document.documentElement.classList.add(theme)

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const newTheme = prevTheme === "light" ? "dark" : "light"

      document.documentElement.classList.remove("light", "dark")

      document.documentElement.classList.add(newTheme)
      localStorage.setItem("theme", newTheme)
      return newTheme
    })
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}
