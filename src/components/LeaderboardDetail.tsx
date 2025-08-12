import { useState, useEffect } from 'react'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { LeaderboardTable } from './ui/LeaderboardTable'
import { ShareButton } from './ui/ShareButton'
import { ArrowLeft, RefreshCw, Calendar, Database } from 'lucide-react'
import type { Leaderboard } from '../App'

interface LeaderboardDetailProps {
  leaderboard: Leaderboard
  onBack: () => void
}

interface LeaderboardEntry {
  id: string
  user_identifier: string
  user_display_name: string
  rank: number
  score: number
  last_updated_timestamp: string
}

export function LeaderboardDetail({ leaderboard, onBack }: LeaderboardDetailProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  // Mock data generator for demo purposes
  const generateMockData = () => {
    const mockEntries: LeaderboardEntry[] = Array.from({ length: 20 }, (_, i) => ({
      id: `entry-${i}`,
      user_identifier: `user${i + 1}`,
      user_display_name: `User ${i + 1}`,
      rank: i + 1,
      score: Math.floor(Math.random() * 1000) + 100,
      last_updated_timestamp: new Date().toISOString()
    })).sort((a, b) => b.score - a.score).map((entry, index) => ({
      ...entry,
      rank: index + 1
    }))

    return mockEntries
  }

  useEffect(() => {
    // In a real app, this would fetch from the API based on the leaderboard config
    setTimeout(() => {
      setEntries(generateMockData())
      setLoading(false)
    }, 1000)
  }, [leaderboard])

  const handleRefresh = async () => {
    setRefreshing(true)
    // Simulate API refresh
    setTimeout(() => {
      setEntries(generateMockData())
      setRefreshing(false)
    }, 1500)
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getMetricLabel = (metric: string) => {
    return metric.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ')
  }

  return (
    <div className="space-y-xl">
      <div className="flex items-center gap-md">
        <Button variant="outline" onClick={onBack} className="p-sm">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-display">{leaderboard.name}</h1>
          <p className="text-body text-text-secondary">{leaderboard.description}</p>
        </div>
        <div className="flex gap-sm">
          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-sm"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <ShareButton leaderboard={leaderboard} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <Card className="p-lg">
          <div className="flex items-center gap-sm mb-sm">
            <Database className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Data Source</span>
          </div>
          <p className="text-heading capitalize">{leaderboard.data_source_api}</p>
        </Card>

        <Card className="p-lg">
          <div className="flex items-center gap-sm mb-sm">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Created</span>
          </div>
          <p className="text-heading">{formatDate(leaderboard.creation_timestamp)}</p>
        </Card>

        <Card className="p-lg">
          <div className="flex items-center gap-sm mb-sm">
            <RefreshCw className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Metric</span>
          </div>
          <p className="text-heading">{getMetricLabel(leaderboard.ranking_metric)}</p>
        </Card>
      </div>

      <Card>
        {loading ? (
          <div className="flex items-center justify-center py-xl">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <LeaderboardTable 
            entries={entries} 
            metric={getMetricLabel(leaderboard.ranking_metric)}
          />
        )}
      </Card>
    </div>
  )
}