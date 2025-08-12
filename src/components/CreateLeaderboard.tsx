import { useState } from 'react'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { Select } from './ui/Select'
import { Card } from './ui/Card'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { usePaymentContext } from '../hooks/usePaymentContext'
import { useSupabase } from '../providers/SupabaseProvider'
import { useAccount } from 'wagmi'

interface CreateLeaderboardProps {
  onBack: () => void
}

export function CreateLeaderboard({ onBack }: CreateLeaderboardProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    data_source_api: 'farcaster',
    ranking_metric: 'cast_count',
    query_config: ''
  })
  const [loading, setLoading] = useState(false)
  const [paid, setPaid] = useState(false)
  const { createSession } = usePaymentContext()
  const { supabase } = useSupabase()
  const { address } = useAccount()

  const dataSourceOptions = [
    { value: 'farcaster', label: 'Farcaster (Social Data)' },
    { value: 'airstack', label: 'Airstack (Onchain Data)' }
  ]

  const rankingMetricOptions = {
    farcaster: [
      { value: 'cast_count', label: 'Cast Count' },
      { value: 'follower_count', label: 'Follower Count' },
      { value: 'engagement_rate', label: 'Engagement Rate' }
    ],
    airstack: [
      { value: 'nft_mint_count', label: 'NFT Mint Count' },
      { value: 'token_transfer_value', label: 'Token Transfer Value' },
      { value: 'transaction_count', label: 'Transaction Count' }
    ]
  }

  const handlePayment = async () => {
    try {
      setLoading(true)
      await createSession()
      setPaid(true)
    } catch (error) {
      console.error('Payment failed:', error)
      alert('Payment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!paid) {
      await handlePayment()
      return
    }

    if (!supabase || !address) {
      alert('Please connect your wallet')
      return
    }

    try {
      setLoading(true)

      const leaderboardData = {
        name: formData.name,
        description: formData.description,
        data_source_api: formData.data_source_api,
        data_source_config: JSON.stringify({
          query: formData.query_config,
          limit: 100
        }),
        ranking_metric: formData.ranking_metric,
        owner_fid: address,
        creation_timestamp: new Date().toISOString()
      }

      const { error } = await supabase
        .from('leaderboards')
        .insert([leaderboardData])

      if (error) {
        console.error('Error creating leaderboard:', error)
        alert('Failed to create leaderboard. Please try again.')
      } else {
        alert('Leaderboard created successfully!')
        onBack()
      }
    } catch (error) {
      console.error('Error:', error)
      alert('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const currentMetricOptions = rankingMetricOptions[formData.data_source_api as keyof typeof rankingMetricOptions]

  return (
    <div className="space-y-xl">
      <div className="flex items-center gap-md">
        <Button variant="outline" onClick={onBack} className="p-sm">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-display">Create Leaderboard</h1>
          <p className="text-body text-text-secondary">
            Set up a new leaderboard to track community activity
          </p>
        </div>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-lg">
          <div>
            <label className="block text-sm font-medium mb-sm">
              Leaderboard Name
            </label>
            <Input
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="e.g., Top Casters This Week"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-sm">
              Description
            </label>
            <Input
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe what this leaderboard tracks"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-sm">
              Data Source
            </label>
            <Select
              value={formData.data_source_api}
              onChange={(value) => handleInputChange('data_source_api', value)}
              options={dataSourceOptions}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-sm">
              Ranking Metric
            </label>
            <Select
              value={formData.ranking_metric}
              onChange={(value) => handleInputChange('ranking_metric', value)}
              options={currentMetricOptions}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-sm">
              Query Configuration (Optional)
            </label>
            <Input
              value={formData.query_config}
              onChange={(e) => handleInputChange('query_config', e.target.value)}
              placeholder="e.g., channel:base or token_address:0x..."
            />
          </div>

          <div className="bg-accent/10 p-lg rounded-lg">
            <p className="text-sm font-medium text-accent mb-sm">
              💰 Payment Required
            </p>
            <p className="text-sm text-text-secondary">
              Creating a leaderboard costs $1 USDC. This enables real-time data tracking and updates.
            </p>
          </div>

          <Button
            type="submit"
            disabled={loading || !formData.name || !formData.description}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-sm animate-spin" />
                {paid ? 'Creating...' : 'Processing Payment...'}
              </>
            ) : paid ? (
              'Create Leaderboard'
            ) : (
              'Pay $1 USDC & Create'
            )}
          </Button>
        </form>
      </Card>
    </div>
  )
}