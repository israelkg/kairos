import { useState } from "react"
import { useForm } from "react-hook-form"
import { BookOpen, Target, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Study } from "@/hooks/useStudies"

interface StudyFormModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: any) => void
  study?: Study
  isEditing?: boolean
}

export function StudyFormModal({ open, onOpenChange, onSubmit, study, isEditing = false }: StudyFormModalProps) {
  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm({
    defaultValues: {
      title: study?.title || "",
      category: study?.category || "",
      total_lessons: study?.total_lessons || 0,
      completed_lessons: study?.completed_lessons || 0,
    }
  })

  const watchedCategory = watch("category")

  const handleFormSubmit = (data: any) => {
    const formData = {
      ...data,
      total_lessons: parseInt(data.total_lessons) || 0,
      completed_lessons: parseInt(data.completed_lessons) || 0,
      progress: Math.round(((parseInt(data.completed_lessons) || 0) / (parseInt(data.total_lessons) || 1)) * 100)
    }
    
    onSubmit(formData)
    onOpenChange(false)
    if (!isEditing) {
      reset()
    }
  }

  const categories = [
    "Programação",
    "Design",
    "Marketing",
    "Vendas",
    "Negócios",
    "Produtividade",
    "Idiomas",
    "Desenvolvimento Pessoal",
    "Tecnologia",
    "Outros"
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            {isEditing ? "Editar Curso" : "Novo Curso"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Título do Curso *</label>
            <Input
              {...register("title", { required: "Título é obrigatório" })}
              placeholder="Ex: Curso de React Avançado"
              className={errors.title ? "border-destructive" : ""}
            />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Categoria</label>
            <Select value={watchedCategory} onValueChange={(value) => setValue("category", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione uma categoria" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Target className="w-4 h-4" />
                Total de Aulas *
              </label>
              <Input
                {...register("total_lessons", { 
                  required: "Total de aulas é obrigatório",
                  min: { value: 1, message: "Deve ter pelo menos 1 aula" }
                })}
                type="number"
                min="1"
                placeholder="Ex: 50"
                className={errors.total_lessons ? "border-destructive" : ""}
              />
              {errors.total_lessons && (
                <p className="text-xs text-destructive">{errors.total_lessons.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Aulas Concluídas
              </label>
              <Input
                {...register("completed_lessons", {
                  min: { value: 0, message: "Não pode ser negativo" }
                })}
                type="number"
                min="0"
                placeholder="Ex: 15"
                className={errors.completed_lessons ? "border-destructive" : ""}
              />
              {errors.completed_lessons && (
                <p className="text-xs text-destructive">{errors.completed_lessons.message}</p>
              )}
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" className="bg-gradient-primary text-white">
              {isEditing ? "Salvar Alterações" : "Adicionar Curso"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}