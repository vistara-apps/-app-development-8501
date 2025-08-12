import { useState } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { CreateLeaderboard } from './components/CreateLeaderboard'
import { LeaderboardDetail } from './components/LeaderboardDetail'
import { useAccount } from 'wagmi'
import { SupabaseProvider } from './providers/SupabaseProvider'

export type View = 'dashboard' | 'create' | 'detail'

export interface Leaderboard {
  id: string
  name: string
  description: string
  data_source_api: string
  data_source_config: string
  ranking_metric: string
  creation_timestamp: string
  owner_fid: string
}

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard')
  const [selectedLeaderboard, setSelectedLeaderboard] = useState<Leaderboard | null>(null)
  const { isConnected } = useAccount()

  const handleViewLeaderboard = (leaderboard: Leaderboard) => {
    setSelectedLeaderboard(leaderboard)
    setCurrentView('detail')
  }

  const handleBackToDashboard = () => {
    setCurrentView('dashboard')
    setSelectedLeaderboard(null)
  }

  const renderContent = () => {
    if (!isConnected) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="text-display mb-lg">Welcome to Rankr</div>
          <p className="text-body text-text-secondary mb-xl max-w-md">
            Create and share dynamic leaderboards based on onchain and social data. 
            Connect your wallet to get started.
          </p>
        </div>
      )
    }

    switch (currentView) {
      case 'create':
        return <CreateLeaderboard onBack={handleBackToDashboard} />
      case 'detail':
        return selectedLeaderboard ? (
          <LeaderboardDetail 
            leaderboard={selectedLeaderboard} 
            onBack={handleBackToDashboard} 
          />
        ) : null
      default:
        return (
          <Dashboard 
            onCreateLeaderboard={() => setCurrentView('create')}
            onViewLeaderboard={handleViewLeaderboard}
          />
        )
    }
  }

  return (
    <SupabaseProvider>
      <AppShell>
        {renderContent()}
      </AppShell>
    </SupabaseProvider>
  )
}

export default App