import { useState, useEffect } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { useToast } from '@/hooks/use-toast'
import type { Tables } from '@/integrations/supabase/types'

export type Task = Tables<'tasks'>

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  const fetchTasks = async () => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setTasks(data || [])
    } catch (error) {
      console.error('Error fetching tasks:', error)
      toast({
        title: 'Erro',
        description: 'Erro ao carregar tarefas',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  const createTask = async (taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([taskData])
        .select()
        .single()

      if (error) throw error
      
      setTasks(prev => [data, ...prev])
      toast({
        title: 'Sucesso',
        description: 'Tarefa criada com sucesso!'
      })
      
      return data
    } catch (error) {
      console.error('Error creating task:', error)
      toast({
        title: 'Erro',
        description: 'Erro ao criar tarefa',
        variant: 'destructive'
      })
      throw error
    }
  }

  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      
      setTasks(prev => prev.map(task => task.id === id ? data : task))
      toast({
        title: 'Sucesso',
        description: 'Tarefa atualizada!'
      })
      
      return data
    } catch (error) {
      console.error('Error updating task:', error)
      toast({
        title: 'Erro',
        description: 'Erro ao atualizar tarefa',
        variant: 'destructive'
      })
      throw error
    }
  }

  const deleteTask = async (id: string) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      setTasks(prev => prev.filter(task => task.id !== id))
      toast({
        title: 'Sucesso',
        description: 'Tarefa removida!'
      })
    } catch (error) {
      console.error('Error deleting task:', error)
      toast({
        title: 'Erro',
        description: 'Erro ao remover tarefa',
        variant: 'destructive'
      })
      throw error
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  return {
    tasks,
    loading,
    createTask,
    updateTask,
    deleteTask,
    refetch: fetchTasks
  }
}