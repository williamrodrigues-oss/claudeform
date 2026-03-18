import { useState, useEffect } from 'react'

const STORAGE_KEY = 'claudeform_progress'

export function useLocalStorage() {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  const save = (payload) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
      setData(payload)
    } catch {
      // Storage might be unavailable
    }
  }

  const clear = () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
      setData(null)
    } catch {
      // ignore
    }
  }

  return { savedData: data, save, clear }
}
