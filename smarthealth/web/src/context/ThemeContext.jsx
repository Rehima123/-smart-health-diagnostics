import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem('sh_theme') === 'dark')

  const toggle = () => setDark(d => {
    localStorage.setItem('sh_theme', !d ? 'dark' : 'light')
    return !d
  })

  const t = {
    dark,
    bg:        dark ? '#0f172a' : '#f0f4f8',
    surface:   dark ? '#1e293b' : '#ffffff',
    surface2:  dark ? '#273548' : '#f8fafc',
    border:    dark ? '#334155' : '#e2e8f0',
    text:      dark ? '#f1f5f9' : '#1e293b',
    textMuted: dark ? '#94a3b8' : '#64748b',
    primary:   '#0f4c81',
    secondary: '#1a7a4a',
    shadow:    dark ? '0 2px 12px rgba(0,0,0,0.4)' : '0 2px 12px rgba(0,0,0,0.07)',
  }

  return <ThemeContext.Provider value={{ ...t, toggle }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
