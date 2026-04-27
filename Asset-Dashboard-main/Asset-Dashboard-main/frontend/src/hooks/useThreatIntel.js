import { useEffect, useState, useCallback } from 'react'
import axios from 'axios'

export default function useThreatIntel(params = {}) {
  const [iocs, setIocs] = useState([])
  const [actors, setActors] = useState([])
  const [trending, setTrending] = useState([])
  const [heatmap, setHeatmap] = useState([])
  const [feedHealth, setFeedHealth] = useState({ data: [], summary: { total: 0, healthy: 0, failing: 0, stale: 0 } })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [iocRes, actorRes, trendRes, heatRes, healthRes] = await Promise.all([
        axios.get('/threat-intel/iocs', { params: { limit: params.limit || 50, page: params.page || 1 } }),
        axios.get('/threat-intel/actors'),
        axios.get('/threat-intel/trending'),
        axios.get('/threat-intel/mitre-heatmap'),
        axios.get('/threat-intel/feed-health'),
      ])
      setIocs(iocRes.data?.data || [])
      setActors(actorRes.data?.data || [])
      setTrending(trendRes.data?.data || [])
      setHeatmap(heatRes.data?.data || [])
      setFeedHealth({
        data: healthRes.data?.data || [],
        summary: healthRes.data?.summary || { total: 0, healthy: 0, failing: 0, stale: 0 },
      })
    } catch (e) {
      setError(e.response?.data?.message || e.message)
    } finally {
      setLoading(false)
    }
  }, [params.limit, params.page])

  useEffect(() => {
    refresh()
  }, [refresh])

  return { iocs, actors, trending, heatmap, feedHealth, loading, error, refresh }
}
