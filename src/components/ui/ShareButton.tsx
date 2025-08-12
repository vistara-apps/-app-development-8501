import { useState } from 'react'
import { Button } from './Button'
import { Share, Check, Copy } from 'lucide-react'
import type { Leaderboard } from '../../App'

interface ShareButtonProps {
  leaderboard: Leaderboard
}

export function ShareButton({ leaderboard }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/leaderboard/${leaderboard.id}`
    const shareText = `Check out the "${leaderboard.name}" leaderboard on Rankr! 🏆`

    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  return (
    <Button
      variant="outline"
      onClick={handleShare}
      className="flex items-center gap-sm"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-green-600" />
          Copied!
        </>
      ) : (
        <>
          <Share className="w-4 h-4" />
          Share
        </>
      )}
    </Button>
  )
}