import { useState, useEffect } from 'react'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { Plus, Calendar, Users, TrendingUp } from 'lucide-react'
import { useSupabase } from '../providers/SupabaseProvider'
import { useAccount } from 'wagmi'
import type { Leaderboard } from '../App'

interface DashboardProps {
  onCreateLeaderboard: () => void
  onViewLeaderboard: (leaderboard: Leaderboard) => void
}

export function Dashboard({ onCreateLeaderboard, onViewLeaderboard }: DashboardProps) {
  const [leaderboards, setLeaderboards] = useState<Leaderboard[]>([])
  const [loading, setLoading] = useState(true)
  const { supabase } = useSupabase()
  const { address } = useAccount()

  useEffect(() => {
    fetchLeaderboards()
  }, [address])

  const fetchLeaderboards = async () => {
    if (!supabase || !address) return

    try {
      const { data, error } = await supabase
        .from('leaderboards')
        .select('*')
        .order('creation_timestamp', { ascending: false })

      if (error) {
        console.error('Error fetching leaderboards:', error)
      } else {
        setLeaderboards(data || [])
      }
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getDataSourceIcon = (api: string) => {
    switch (api) {
      case 'farcaster':
        return <Users className="w-4 h-4" />
      case 'airstack':
        return <TrendingUp className="w-4 h-4" />
      default:
        return <TrendingUp className="w-4 h-4" />
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-xl">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-display">Your Leaderboards</h1>
          <p className="text-body text-text-secondary mt-sm">
            Create and manage dynamic leaderboards for your community
          </p>
        </div>
        <Button onClick={onCreateLeaderboard} className="flex items-center gap-sm">
          <Plus className="w-4 h-4" />
          Create Leaderboard
        </Button>
      </div>

      {leaderboards.length === 0 ? (
        <Card className="text-center py-xl">
          <TrendingUp className="w-12 h-12 text-text-secondary mx-auto mb-lg" />
          <h3 className="text-heading mb-md">No leaderboards yet</h3>
          <p className="text-body text-text-secondary mb-lg">
            Create your first leaderboard to start tracking and ranking community activity
          </p>
          <Button onClick={onCreateLeaderboard}>
            Create Your First Leaderboard
          </Button>
        </Card>
      ) : (
        <div className="grid gap-lg">
          {leaderboards.map((leaderboard) => (
            <Card 
              key={leaderboard.id} 
              className="cursor-pointer hover:shadow-lg transition-shadow duration-200"
              onClick={() => onViewLeaderboard(leaderboard)}
            >
              <div className="flex justify-between items-start mb-md">
                <div className="flex items-center gap-sm">
                  {getDataSourceIcon(leaderboard.data_source_api)}
                  <h3 className="text-heading">{leaderboard.name}</h3>
                </div>
                <div className="flex items-center gap-sm text-text-secondary text-sm">
                  <Calendar className="w-4 h-4" />
                  {formatDate(leaderboard.creation_timestamp)}
                </div>
              </div>
              
              <p className="text-body text-text-secondary mb-md">
                {leaderboard.description}
              </p>
              
              <div className="flex items-center justify-between text-sm">
                <span className="bg-primary/10 text-primary px-sm py-1 rounded-md">
                  {leaderboard.ranking_metric.replace('_', ' ')}
                </span>
                <span className="text-text-secondary">
                  {leaderboard.data_source_api}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}