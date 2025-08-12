import { Trophy, Medal, Award } from 'lucide-react'

interface LeaderboardEntry {
  id: string
  user_identifier: string
  user_display_name: string
  rank: number
  score: number
  last_updated_timestamp: string
}

interface LeaderboardTableProps {
  entries: LeaderboardEntry[]
  metric: string
}

export function LeaderboardTable({ entries, metric }: LeaderboardTableProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-text-secondary font-medium">{rank}</span>
    }
  }

  const formatScore = (score: number) => {
    return score.toLocaleString()
  }

  return (
    <div>
      <div className="mb-lg">
        <h3 className="text-heading">Rankings</h3>
        <p className="text-sm text-text-secondary">Sorted by {metric}</p>
      </div>
      
      <div className="space-y-sm">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className={`flex items-center justify-between p-md rounded-lg border ${
              entry.rank <= 3 ? 'bg-accent/5 border-accent/20' : 'bg-gray-50 border-gray-200'
            }`}
          >
            <div className="flex items-center gap-md">
              {getRankIcon(entry.rank)}
              <div>
                <p className="font-medium text-text-primary">
                  {entry.user_display_name}
                </p>
                <p className="text-sm text-text-secondary">
                  {entry.user_identifier}
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="font-semibold text-lg text-primary">
                {formatScore(entry.score)}
              </p>
              <p className="text-sm text-text-secondary">
                {metric.toLowerCase()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}