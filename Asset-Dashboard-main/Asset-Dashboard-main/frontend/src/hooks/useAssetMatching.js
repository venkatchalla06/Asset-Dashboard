import { useEffect, useState, useCallback } from 'react'
import axios from 'axios'

export default function useAssetMatching() {
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      const res = await axios.get('/threat-intel/asset-match')
      setMatches(res.data?.data || [])
    } catch {
      setMatches([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const byAssetIp = matches.reduce((acc, m) => {
    if (m.ipAddress) acc[m.ipAddress] = m
    return acc
  }, {})

  return { matches, byAssetIp, loading, refresh }
}
