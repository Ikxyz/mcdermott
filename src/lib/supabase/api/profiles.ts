import { createClient } from '../client'
import type { Database } from '../database.types'

type Profile = Database['public']['Tables']['profiles']['Row']
type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

export const profilesApi = {
  // Get all profiles (admin only)
  async getAll(role?: 'investor' | 'worker' | 'admin') {
    const supabase = createClient()
    
    let query = supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (role) {
      query = query.eq('role', role)
    }
    
    const { data, error } = await query
    
    if (error) {
      console.error('Error fetching profiles:', error)
      throw error
    }
    
    return data
  },

  // Get single profile
  async getById(id: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching profile:', error)
      throw error
    }
    
    return data
  },

  // Get current user's profile
  async getCurrentUser() {
    const supabase = createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      throw new Error('No authenticated user')
    }
    
    return this.getById(user.id)
  },

  // Create profile (usually handled by trigger, but can be used for manual creation)
  async create(profile: ProfileInsert) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('profiles')
      .insert(profile)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating profile:', error)
      throw error
    }
    
    return data
  },

  // Update profile
  async update(id: string, updates: ProfileUpdate) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating profile:', error)
      throw error
    }
    
    return data
  },

  // Delete profile (soft delete by setting status to inactive)
  async delete(id: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('profiles')
      .update({ status: 'inactive' })
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error deleting profile:', error)
      throw error
    }
    
    return data
  },

  // Get investors with their investment summary
  async getInvestorsWithSummary() {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        investments (
          id,
          amount,
          status,
          current_roi,
          projected_return
        )
      `)
      .eq('role', 'investor')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching investors:', error)
      throw error
    }
    
    return data
  },

  // Get workers with their project assignments
  async getWorkersWithProjects() {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        tasks (
          id,
          title,
          status,
          project_id
        ),
        time_entries (
          id,
          hours_logged,
          status
        )
      `)
      .eq('role', 'worker')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching workers:', error)
      throw error
    }
    
    return data
  }
}