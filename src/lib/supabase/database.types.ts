export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          first_name: string | null
          last_name: string | null
          phone: string | null
          address: string | null
          origin: string | null
          role: 'admin' | 'investor' | 'worker'
          status: 'active' | 'inactive'
          join_date: string
          created_at: string
          updated_at: string
          // Investor specific fields
          total_invested?: number
          current_balance?: number
          total_roi?: number
          // Worker specific fields
          username?: string
          contract_info?: string
        }
        Insert: {
          id?: string
          email: string
          first_name?: string | null
          last_name?: string | null
          phone?: string | null
          address?: string | null
          origin?: string | null
          role: 'admin' | 'investor' | 'worker'
          status?: 'active' | 'inactive'
          join_date?: string
          created_at?: string
          updated_at?: string
          total_invested?: number
          current_balance?: number
          total_roi?: number
          username?: string
          contract_info?: string
        }
        Update: {
          id?: string
          email?: string
          first_name?: string | null
          last_name?: string | null
          phone?: string | null
          address?: string | null
          origin?: string | null
          role?: 'admin' | 'investor' | 'worker'
          status?: 'active' | 'inactive'
          join_date?: string
          created_at?: string
          updated_at?: string
          total_invested?: number
          current_balance?: number
          total_roi?: number
          username?: string
          contract_info?: string
        }
      }
      investment_tiers: {
        Row: {
          id: string
          tier: number
          name: string
          min_investment: number
          max_investment: number
          duration_days: number
          roi_percentage: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          tier: number
          name: string
          min_investment: number
          max_investment: number
          duration_days: number
          roi_percentage: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          tier?: number
          name?: string
          min_investment?: number
          max_investment?: number
          duration_days?: number
          roi_percentage?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      investments: {
        Row: {
          id: string
          investor_id: string
          tier_id: string
          amount: number
          start_date: string
          end_date: string
          status: 'active' | 'completed' | 'pending' | 'withdrawn'
          current_roi?: number
          projected_return?: number
          actual_return?: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          investor_id: string
          tier_id: string
          amount: number
          start_date: string
          end_date: string
          status?: 'active' | 'completed' | 'pending' | 'withdrawn'
          current_roi?: number
          projected_return?: number
          actual_return?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          investor_id?: string
          tier_id?: string
          amount?: number
          start_date?: string
          end_date?: string
          status?: 'active' | 'completed' | 'pending' | 'withdrawn'
          current_roi?: number
          projected_return?: number
          actual_return?: number
          created_at?: string
          updated_at?: string
        }
      }
      withdrawal_requests: {
        Row: {
          id: string
          investor_id: string
          amount: number
          status: 'pending' | 'processing' | 'completed' | 'rejected'
          payment_method: 'bank' | 'crypto'
          bank_details: Json | null
          crypto_details: Json | null
          token: string | null
          request_date: string
          processed_date: string | null
          processed_by: string | null
          reason: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          investor_id: string
          amount: number
          status?: 'pending' | 'processing' | 'completed' | 'rejected'
          payment_method: 'bank' | 'crypto'
          bank_details?: Json | null
          crypto_details?: Json | null
          token?: string | null
          request_date?: string
          processed_date?: string | null
          processed_by?: string | null
          reason?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          investor_id?: string
          amount?: number
          status?: 'pending' | 'processing' | 'completed' | 'rejected'
          payment_method?: 'bank' | 'crypto'
          bank_details?: Json | null
          crypto_details?: Json | null
          token?: string | null
          request_date?: string
          processed_date?: string | null
          processed_by?: string | null
          reason?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      transactions: {
        Row: {
          id: string
          user_id: string
          type: 'investment' | 'withdrawal' | 'roi_payout'
          amount: number
          description: string | null
          status: 'pending' | 'completed' | 'failed'
          reference_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          type: 'investment' | 'withdrawal' | 'roi_payout'
          amount: number
          description?: string | null
          status?: 'pending' | 'completed' | 'failed'
          reference_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          type?: 'investment' | 'withdrawal' | 'roi_payout'
          amount?: number
          description?: string | null
          status?: 'pending' | 'completed' | 'failed'
          reference_id?: string | null
          created_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          name: string
          description: string | null
          status: 'active' | 'completed' | 'on_hold'
          start_date: string
          end_date: string | null
          progress: number
          assigned_workers: string[]
          project_manager_id: string | null
          budget: number | null
          budget_used: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          status?: 'active' | 'completed' | 'on_hold'
          start_date: string
          end_date?: string | null
          progress?: number
          assigned_workers?: string[]
          project_manager_id?: string | null
          budget?: number | null
          budget_used?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          status?: 'active' | 'completed' | 'on_hold'
          start_date?: string
          end_date?: string | null
          progress?: number
          assigned_workers?: string[]
          project_manager_id?: string | null
          budget?: number | null
          budget_used?: number | null
          created_at?: string
          updated_at?: string
        }
      }
      tasks: {
        Row: {
          id: string
          project_id: string
          title: string
          description: string | null
          status: 'pending' | 'in_progress' | 'completed'
          priority: 'low' | 'medium' | 'high'
          assigned_to: string | null
          due_date: string | null
          estimated_hours: number | null
          actual_hours: number
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_id: string
          title: string
          description?: string | null
          status?: 'pending' | 'in_progress' | 'completed'
          priority?: 'low' | 'medium' | 'high'
          assigned_to?: string | null
          due_date?: string | null
          estimated_hours?: number | null
          actual_hours?: number
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          title?: string
          description?: string | null
          status?: 'pending' | 'in_progress' | 'completed'
          priority?: 'low' | 'medium' | 'high'
          assigned_to?: string | null
          due_date?: string | null
          estimated_hours?: number | null
          actual_hours?: number
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      time_entries: {
        Row: {
          id: string
          worker_id: string
          project_id: string
          task_id: string | null
          hours_logged: number
          work_date: string
          description: string | null
          is_billable: boolean
          status: 'pending' | 'approved' | 'rejected'
          approved_by: string | null
          approved_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          worker_id: string
          project_id: string
          task_id?: string | null
          hours_logged: number
          work_date: string
          description?: string | null
          is_billable?: boolean
          status?: 'pending' | 'approved' | 'rejected'
          approved_by?: string | null
          approved_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          worker_id?: string
          project_id?: string
          task_id?: string | null
          hours_logged?: number
          work_date?: string
          description?: string | null
          is_billable?: boolean
          status?: 'pending' | 'approved' | 'rejected'
          approved_by?: string | null
          approved_at?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}