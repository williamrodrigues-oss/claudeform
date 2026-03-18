import { useMemo } from 'react'

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']

export function useUTM() {
  const utms = useMemo(() => {
    const params = new URLSearchParams(window.location.search)
    const result = {}

    UTM_KEYS.forEach((key) => {
      const val = params.get(key)
      if (val) result[key] = val
    })

    return result
  }, [])

  return utms
}
