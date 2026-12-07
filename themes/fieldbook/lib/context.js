import { createContext, useContext } from 'react'

export const ThemeFieldbookContext = createContext(null)
export const useFieldbook = () => useContext(ThemeFieldbookContext)
