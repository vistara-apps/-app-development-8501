import { createContext, useContext, ReactNode } from 'react'
import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Replace with your actual Supabase URL and anon key
const supabaseUrl = 'https://your-project.supabase.co'
const supabaseAnonKey = 'your-anon-key'

interface SupabaseContextType {
  supabase: SupabaseClient | null
}

const SupabaseContext = createContext<SupabaseContextType>({ supabase: null })

export function useSupabase() {
  return useContext(SupabaseContext)
}

interface SupabaseProviderProps {
  children: ReactNode
}

export function SupabaseProvider({ children }: SupabaseProviderProps) {
  // For demo purposes, we'll create a mock client
  // In production, replace with actual Supabase credentials
  const supabase = process.env.NODE_ENV === 'production' 
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null // Mock for development

  return (
    <SupabaseContext.Provider value={{ supabase }}>
      {children}
    </SupabaseContext.Provider>
  )
}