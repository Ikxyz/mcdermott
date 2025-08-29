import { createClient } from '../client'
import type { Database } from '../database.types'

type WithdrawalRequest = Database['public']['Tables']['withdrawal_requests']['Row']
type WithdrawalInsert = Database['public']['Tables']['withdrawal_requests']['Insert']
type WithdrawalUpdate = Database['public']['Tables']['withdrawal_requests']['Update']

export const withdrawalsApi = {
  // Get all withdrawal requests
  async getAll(investorId?: string) {
    const supabase = createClient()
    
    let query = supabase
      .from('withdrawal_requests')
      .select(`
        *,
        profiles!investor_id (
          first_name,
          last_name,
          email
        ),
        profiles!processed_by (
          first_name,
          last_name
        )
      `)
      .order('created_at', { ascending: false })
    
    if (investorId) {
      query = query.eq('investor_id', investorId)
    }
    
    const { data, error } = await query
    
    if (error) {
      console.error('Error fetching withdrawal requests:', error)
      throw error
    }
    
    return data
  },

  // Get single withdrawal request
  async getById(id: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('withdrawal_requests')
      .select(`
        *,
        profiles!investor_id (
          first_name,
          last_name,
          email,
          current_balance
        )
      `)
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching withdrawal request:', error)
      throw error
    }
    
    return data
  },

  // Create withdrawal request
  async create(withdrawal: WithdrawalInsert) {
    const supabase = createClient()
    
    // Generate unique token
    withdrawal.token = Math.random().toString(36).substring(2, 15) + 
                      Math.random().toString(36).substring(2, 15)
    
    const { data, error } = await supabase
      .from('withdrawal_requests')
      .insert(withdrawal)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating withdrawal request:', error)
      throw error
    }
    
    // Create transaction record
    await supabase
      .from('transactions')
      .insert({
        user_id: withdrawal.investor_id,
        type: 'withdrawal',
        amount: withdrawal.amount,
        description: `Withdrawal request submitted`,
        reference_id: data.id,
        status: 'pending'
      })
    
    return data
  },

  // Update withdrawal request
  async update(id: string, updates: WithdrawalUpdate) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('withdrawal_requests')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating withdrawal request:', error)
      throw error
    }
    
    // Update related transaction if status changed
    if (updates.status) {
      await supabase
        .from('transactions')
        .update({ 
          status: updates.status === 'completed' ? 'completed' : 
                  updates.status === 'rejected' ? 'failed' : 'pending'
        })
        .eq('reference_id', id)
        .eq('type', 'withdrawal')
    }
    
    return data
  },

  // Approve withdrawal (admin only)
  async approve(id: string, adminId: string) {
    const supabase = createClient()
    
    const { data: withdrawal } = await this.getById(id)
    
    if (!withdrawal) {
      throw new Error('Withdrawal request not found')
    }
    
    const { data, error } = await supabase
      .from('withdrawal_requests')
      .update({
        status: 'completed',
        processed_date: new Date().toISOString(),
        processed_by: adminId
      })
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error approving withdrawal:', error)
      throw error
    }
    
    // Update investor's balance
    await supabase.rpc('decrement_balance', {
      investor_id: withdrawal.investor_id,
      amount: withdrawal.amount
    })
    
    // Update transaction
    await supabase
      .from('transactions')
      .update({ status: 'completed' })
      .eq('reference_id', id)
      .eq('type', 'withdrawal')
    
    return data
  },

  // Reject withdrawal (admin only)
  async reject(id: string, adminId: string, reason: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('withdrawal_requests')
      .update({
        status: 'rejected',
        processed_date: new Date().toISOString(),
        processed_by: adminId,
        reason
      })
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error rejecting withdrawal:', error)
      throw error
    }
    
    // Update transaction
    await supabase
      .from('transactions')
      .update({ status: 'failed' })
      .eq('reference_id', id)
      .eq('type', 'withdrawal')
    
    return data
  },

  // Cancel withdrawal request (by investor)
  async cancel(id: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('withdrawal_requests')
      .update({ status: 'rejected', reason: 'Cancelled by user' })
      .eq('id', id)
      .eq('status', 'pending') // Can only cancel pending requests
      .select()
      .single()
    
    if (error) {
      console.error('Error cancelling withdrawal:', error)
      throw error
    }
    
    // Update transaction
    await supabase
      .from('transactions')
      .update({ status: 'failed' })
      .eq('reference_id', id)
      .eq('type', 'withdrawal')
    
    return data
  },

  // Get pending withdrawals count (for admin dashboard)
  async getPendingCount() {
    const supabase = createClient()
    
    const { count, error } = await supabase
      .from('withdrawal_requests')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending')
    
    if (error) {
      console.error('Error counting pending withdrawals:', error)
      throw error
    }
    
    return count || 0
  }
}