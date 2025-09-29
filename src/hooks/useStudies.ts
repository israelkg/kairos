import { useState, useEffect } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { useToast } from '@/hooks/use-toast'
import type { Tables } from '@/integrations/supabase/types'

export type Study = Tables<'studies'>

export function useStudies() {
  const [studies, setStudies] = useState<Study[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  const fetchStudies = async () => {
    try {
      const { data, error } = await supabase
        .from('studies')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setStudies(data || [])
    } catch (error) {
      console.error('Error fetching studies:', error)
      toast({
        title: 'Erro',
        description: 'Erro ao carregar estudos',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  const updateProgress = async (id: string, completedLessons: number) => {
    try {
      const study = studies.find(s => s.id === id)
      if (!study) return

      const progress = Math.round((completedLessons / study.total_lessons) * 100)
      
      const { data, error } = await supabase
        .from('studies')
        .update({ completed_lessons: completedLessons, progress })
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      
      setStudies(prev => prev.map(study => study.id === id ? data : study))
      toast({
        title: 'Progresso atualizado!',
        description: `${data.title}: ${progress}% concluído`
      })
      
      return data
    } catch (error) {
      console.error('Error updating study progress:', error)
      toast({
        title: 'Erro',
        description: 'Erro ao atualizar progresso',
        variant: 'destructive'
      })
      throw error
    }
  }

  const createStudy = async (studyData: Omit<Study, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await supabase
        .from('studies')
        .insert([studyData])
        .select()
        .single()

      if (error) throw error
      
      setStudies(prev => [data, ...prev])
      toast({
        title: 'Sucesso',
        description: 'Estudo adicionado!'
      })
      
      return data
    } catch (error) {
      console.error('Error creating study:', error)
      toast({
        title: 'Erro',
        description: 'Erro ao criar estudo',
        variant: 'destructive'
      })
      throw error
    }
  }

  useEffect(() => {
    fetchStudies()
  }, [])

  return {
    studies,
    loading,
    updateProgress,
    createStudy,
    refetch: fetchStudies
  }
}