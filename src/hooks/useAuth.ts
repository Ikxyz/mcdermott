import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { profilesApi } from '@/lib/supabase/api'
import type { User } from '@supabase/supabase-js'
import type { Database } from '@/lib/supabase/database.types'

type Profile = Database['public']['Tables']['profiles']['Row']

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        
        if (user) {
          setUser(user)
          // Fetch profile
          const profile = await profilesApi.getById(user.id)
          setProfile(profile)
        }
      } catch (error) {
        console.error('Error getting initial session:', error)
      } finally {
        setLoading(false)
      }
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        setUser(session.user)
        try {
          const profile = await profilesApi.getById(session.user.id)
          setProfile(profile)
        } catch (error) {
          console.error('Error fetching profile:', error)
        }
      } else if (event === 'SIGNED_OUT') {
        setUser(null)
        setProfile(null)
        router.push('/login')
      }
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [router, supabase])

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) throw error

    if (data.user) {
      const profile = await profilesApi.getById(data.user.id)
      setProfile(profile)
      
      // Redirect based on role
      switch (profile.role) {
        case 'admin':
          router.push('/dashboard/admin')
          break
        case 'investor':
          router.push('/dashboard/investor')
          break
        case 'worker':
          router.push('/dashboard/worker')
          break
        default:
          router.push('/dashboard')
      }
    }

    return data
  }

  const signUp = async (email: string, password: string, role: 'investor' | 'worker' = 'investor') => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role
        }
      }
    })

    if (error) throw error
    return data
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    
    setUser(null)
    setProfile(null)
    router.push('/login')
  }

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) throw new Error('No user logged in')
    
    const updatedProfile = await profilesApi.update(user.id, updates)
    setProfile(updatedProfile)
    return updatedProfile
  }

  return {
    user,
    profile,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
    isAdmin: profile?.role === 'admin',
    isInvestor: profile?.role === 'investor',
    isWorker: profile?.role === 'worker'
  }
}