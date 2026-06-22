import { useCallback, useEffect, useState } from "react"

const STORAGE_KEY = "qf-theme"

function getInitialTheme() {
  if (typeof window === "undefined") return "dark"
  try {
    return localStorage.getItem(STORAGE_KEY) || "dark"
  } catch {
    return "dark"
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"))
  }, [])

  return { theme, toggleTheme }
}
