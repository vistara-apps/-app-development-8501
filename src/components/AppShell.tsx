import { ReactNode } from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { TrendingUp } from 'lucide-react'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-surface shadow-card border-b border-gray-200">
        <div className="max-w-screen-md mx-auto px-lg py-md flex justify-between items-center">
          <div className="flex items-center gap-md">
            <TrendingUp className="w-8 h-8 text-primary" />
            <h1 className="text-heading text-primary">Rankr</h1>
          </div>
          <ConnectButton />
        </div>
      </header>
      
      <main className="max-w-screen-md mx-auto px-lg py-xl">
        {children}
      </main>
    </div>
  )
}