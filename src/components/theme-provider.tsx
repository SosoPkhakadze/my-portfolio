import { useEffect, useState } from 'react'
import { ThemeProviderContext, type Theme } from '../hooks/use-theme'

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

export function ThemeProvider({
  children,
  defaultTheme = 'dark',
  storageKey = 'vite-ui-theme',
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved === 'dark' || saved === 'light' || saved === 'system' ? saved : defaultTheme
    } catch {
      return defaultTheme
    }
  })

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')

    let themeToApply: 'dark' | 'light'

    if (theme === 'system') {
      themeToApply = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    } else {
      themeToApply = theme
    }

    root.classList.add(themeToApply)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', themeToApply === 'dark' ? '#0a0f16' : '#f6f7f8')
  }, [theme])

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      try {
        localStorage.setItem(storageKey, theme)
      } catch {
        // Local files can still switch themes when the browser disables storage.
      }
      setTheme(theme)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}
