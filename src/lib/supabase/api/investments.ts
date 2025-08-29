import { createClient } from '../client'
import type { Database } from '../database.types'

type Investment = Database['public']['Tables']['investments']['Row']
type InvestmentInsert = Database['public']['Tables']['investments']['Insert']
type InvestmentUpdate = Database['public']['Tables']['investments']['Update']
type InvestmentTier = Database['public']['Tables']['investment_tiers']['Row']

export const investmentsApi = {
  // Get all investments (admin) or user's investments
  async getAll(investorId?: string) {
    const supabase = createClient()
    
    let query = supabase
      .from('investments')
      .select(`
        *,
        investment_tiers (
          tier,
          name,
          roi_percentage,
          duration_days
        ),
        profiles!investor_id (
          first_name,
          last_name,
          email
        )
      `)
      .order('created_at', { ascending: false })
    
    if (investorId) {
      query = query.eq('investor_id', investorId)
    }
    
    const { data, error } = await query
    
    if (error) {
      console.error('Error fetching investments:', error)
      throw error
    }
    
    return data
  },

  // Get single investment
  async getById(id: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('investments')
      .select(`
        *,
        investment_tiers (
          tier,
          name,
          roi_percentage,
          duration_days
        )
      `)
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching investment:', error)
      throw error
    }
    
    return data
  },

  // Create new investment
  async create(investment: InvestmentInsert) {
    const supabase = createClient()
    
    // Calculate projected return based on tier
    const { data: tier } = await supabase
      .from('investment_tiers')
      .select('roi_percentage')
      .eq('id', investment.tier_id!)
      .single()
    
    if (tier) {
      investment.projected_return = investment.amount * (1 + tier.roi_percentage / 100)
    }
    
    const { data, error } = await supabase
      .from('investments')
      .insert(investment)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating investment:', error)
      throw error
    }
    
    // Create transaction record
    await supabase
      .from('transactions')
      .insert({
        user_id: investment.investor_id,
        type: 'investment',
        amount: investment.amount,
        description: `New investment created`,
        reference_id: data.id,
        status: 'completed'
      })
    
    // Update investor's total_invested
    await supabase.rpc('increment_total_invested', {
      investor_id: investment.investor_id,
      amount: investment.amount
    })
    
    return data
  },

  // Update investment
  async update(id: string, updates: InvestmentUpdate) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('investments')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating investment:', error)
      throw error
    }
    
    return data
  },

  // Cancel/withdraw investment
  async withdraw(id: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('investments')
      .update({ status: 'withdrawn' })
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error withdrawing investment:', error)
      throw error
    }
    
    return data
  },

  // Get active investments
  async getActive(investorId?: string) {
    const supabase = createClient()
    
    let query = supabase
      .from('investments')
      .select(`
        *,
        investment_tiers (
          tier,
          name,
          roi_percentage,
          duration_days
        )
      `)
      .eq('status', 'active')
      .order('created_at', { ascending: false })
    
    if (investorId) {
      query = query.eq('investor_id', investorId)
    }
    
    const { data, error } = await query
    
    if (error) {
      console.error('Error fetching active investments:', error)
      throw error
    }
    
    return data
  },

  // Calculate ROI for an investment
  calculateROI(investment: Investment & { investment_tiers: { roi_percentage: number } }) {
    const startDate = new Date(investment.start_date)
    const endDate = new Date(investment.end_date)
    const today = new Date()
    
    if (today > endDate) {
      return investment.amount * (investment.investment_tiers.roi_percentage / 100)
    }
    
    const totalDays = Math.floor((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
    const daysPassed = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
    const progressPercentage = daysPassed / totalDays
    
    return investment.amount * (investment.investment_tiers.roi_percentage / 100) * progressPercentage
  }
}

// Investment Tiers API
export const investmentTiersApi = {
  // Get all tiers
  async getAll(activeOnly = true) {
    const supabase = createClient()
    
    let query = supabase
      .from('investment_tiers')
      .select('*')
      .order('tier', { ascending: true })
    
    if (activeOnly) {
      query = query.eq('is_active', true)
    }
    
    const { data, error } = await query
    
    if (error) {
      console.error('Error fetching investment tiers:', error)
      throw error
    }
    
    return data
  },

  // Get single tier
  async getById(id: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('investment_tiers')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching investment tier:', error)
      throw error
    }
    
    return data
  },

  // Create tier (admin only)
  async create(tier: Database['public']['Tables']['investment_tiers']['Insert']) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('investment_tiers')
      .insert(tier)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating investment tier:', error)
      throw error
    }
    
    return data
  },

  // Update tier (admin only)
  async update(id: string, updates: Database['public']['Tables']['investment_tiers']['Update']) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('investment_tiers')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating investment tier:', error)
      throw error
    }
    
    return data
  },

  // Delete tier (soft delete by setting is_active to false)
  async delete(id: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('investment_tiers')
      .update({ is_active: false })
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error deleting investment tier:', error)
      throw error
    }
    
    return data
  }
}