import { createClient } from '../client'
import type { Database } from '../database.types'

type Project = Database['public']['Tables']['projects']['Row']
type ProjectInsert = Database['public']['Tables']['projects']['Insert']
type ProjectUpdate = Database['public']['Tables']['projects']['Update']
type Task = Database['public']['Tables']['tasks']['Row']
type TaskInsert = Database['public']['Tables']['tasks']['Insert']
type TaskUpdate = Database['public']['Tables']['tasks']['Update']

export const projectsApi = {
  // Get all projects
  async getAll(workerId?: string) {
    const supabase = createClient()
    
    let query = supabase
      .from('projects')
      .select(`
        *,
        profiles!project_manager_id (
          first_name,
          last_name
        ),
        tasks (
          id,
          title,
          status,
          priority
        )
      `)
      .order('created_at', { ascending: false })
    
    if (workerId) {
      // Filter projects where worker is assigned
      query = query.contains('assigned_workers', [workerId])
    }
    
    const { data, error } = await query
    
    if (error) {
      console.error('Error fetching projects:', error)
      throw error
    }
    
    return data
  },

  // Get single project
  async getById(id: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('projects')
      .select(`
        *,
        profiles!project_manager_id (
          first_name,
          last_name,
          email
        ),
        tasks (
          *,
          profiles!assigned_to (
            first_name,
            last_name
          )
        )
      `)
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching project:', error)
      throw error
    }
    
    return data
  },

  // Create project (admin/manager only)
  async create(project: ProjectInsert) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('projects')
      .insert(project)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating project:', error)
      throw error
    }
    
    return data
  },

  // Update project
  async update(id: string, updates: ProjectUpdate) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating project:', error)
      throw error
    }
    
    return data
  },

  // Delete project (soft delete by setting status to on_hold)
  async delete(id: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('projects')
      .update({ status: 'on_hold' })
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error deleting project:', error)
      throw error
    }
    
    return data
  },

  // Assign worker to project
  async assignWorker(projectId: string, workerId: string) {
    const supabase = createClient()
    
    // Get current assigned workers
    const { data: project } = await this.getById(projectId)
    
    if (!project) {
      throw new Error('Project not found')
    }
    
    const assignedWorkers = project.assigned_workers || []
    
    if (!assignedWorkers.includes(workerId)) {
      assignedWorkers.push(workerId)
      
      const { data, error } = await supabase
        .from('projects')
        .update({ assigned_workers: assignedWorkers })
        .eq('id', projectId)
        .select()
        .single()
      
      if (error) {
        console.error('Error assigning worker:', error)
        throw error
      }
      
      return data
    }
    
    return project
  },

  // Remove worker from project
  async removeWorker(projectId: string, workerId: string) {
    const supabase = createClient()
    
    // Get current assigned workers
    const { data: project } = await this.getById(projectId)
    
    if (!project) {
      throw new Error('Project not found')
    }
    
    const assignedWorkers = (project.assigned_workers || [])
      .filter(id => id !== workerId)
    
    const { data, error } = await supabase
      .from('projects')
      .update({ assigned_workers: assignedWorkers })
      .eq('id', projectId)
      .select()
      .single()
    
    if (error) {
      console.error('Error removing worker:', error)
      throw error
    }
    
    return data
  }
}

// Tasks API
export const tasksApi = {
  // Get all tasks
  async getAll(filters?: { projectId?: string; assignedTo?: string; status?: string }) {
    const supabase = createClient()
    
    let query = supabase
      .from('tasks')
      .select(`
        *,
        projects (
          name
        ),
        profiles!assigned_to (
          first_name,
          last_name
        ),
        profiles!created_by (
          first_name,
          last_name
        )
      `)
      .order('created_at', { ascending: false })
    
    if (filters?.projectId) {
      query = query.eq('project_id', filters.projectId)
    }
    
    if (filters?.assignedTo) {
      query = query.eq('assigned_to', filters.assignedTo)
    }
    
    if (filters?.status) {
      query = query.eq('status', filters.status)
    }
    
    const { data, error } = await query
    
    if (error) {
      console.error('Error fetching tasks:', error)
      throw error
    }
    
    return data
  },

  // Get single task
  async getById(id: string) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('tasks')
      .select(`
        *,
        projects (
          name
        ),
        profiles!assigned_to (
          first_name,
          last_name,
          email
        )
      `)
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching task:', error)
      throw error
    }
    
    return data
  },

  // Create task
  async create(task: TaskInsert) {
    const supabase = createClient()
    
    const { data: { user } } = await supabase.auth.getUser()
    
    if (user) {
      task.created_by = user.id
    }
    
    const { data, error } = await supabase
      .from('tasks')
      .insert(task)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating task:', error)
      throw error
    }
    
    return data
  },

  // Update task
  async update(id: string, updates: TaskUpdate) {
    const supabase = createClient()
    
    const { data, error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating task:', error)
      throw error
    }
    
    return data
  },

  // Delete task
  async delete(id: string) {
    const supabase = createClient()
    
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting task:', error)
      throw error
    }
    
    return true
  },

  // Update task status
  async updateStatus(id: string, status: 'pending' | 'in_progress' | 'completed') {
    return this.update(id, { status })
  },

  // Assign task to worker
  async assign(id: string, workerId: string) {
    return this.update(id, { assigned_to: workerId })
  },

  // Log hours for task
  async logHours(id: string, hours: number) {
    const supabase = createClient()
    
    // Get current hours
    const { data: task } = await this.getById(id)
    
    if (!task) {
      throw new Error('Task not found')
    }
    
    return this.update(id, { 
      actual_hours: (task.actual_hours || 0) + hours 
    })
  }
}