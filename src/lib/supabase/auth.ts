import { createClient } from './client'

export const auth = {
  // Sign up new user
  async signUp(email: string, password: string, role: 'investor' | 'worker' | 'admin' = 'investor') {
    const supabase = createClient()
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role // This will be used by the trigger to set the profile role
        }
      }
    })
    
    if (error) {
      console.error('Error signing up:', error)
      throw error
    }
    
    return data
  },

  // Sign in
  async signIn(email: string, password: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    
    if (error) {
      console.error('Error signing in:', error)
      throw error
    }
    
    return data
  },

  // Sign out
  async signOut() {
    const supabase = createClient()
    
    const { error } = await supabase.auth.signOut()
    
    if (error) {
      console.error('Error signing out:', error)
      throw error
    }
  },

  // Get current user
  async getCurrentUser() {
    const supabase = createClient()
    
    const { data: { user }, error } = await supabase.auth.getUser()
    
    if (error) {
      console.error('Error getting user:', error)
      throw error
    }
    
    return user
  },

  // Get current session
  async getSession() {
    const supabase = createClient()
    
    const { data: { session }, error } = await supabase.auth.getSession()
    
    if (error) {
      console.error('Error getting session:', error)
      throw error
    }
    
    return session
  },

  // Reset password
  async resetPassword(email: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`
    })
    
    if (error) {
      console.error('Error resetting password:', error)
      throw error
    }
    
    return data
  },

  // Update password
  async updatePassword(newPassword: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword
    })
    
    if (error) {
      console.error('Error updating password:', error)
      throw error
    }
    
    return data
  }
}