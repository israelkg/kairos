import { useState } from "react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { Calendar, Clock, Tag, FolderOpen, Edit3, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PriorityBadge } from "@/components/ui/priority-badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Task } from "@/hooks/useTasks"

interface TaskDetailsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  task: Task | null
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
}

export function TaskDetailsModal({ open, onOpenChange, task, onEdit, onDelete }: TaskDetailsModalProps) {
  if (!task) return null

  const statusLabels = {
    todo: "Para Fazer",
    in_progress: "Em Progresso", 
    review: "Revisão",
    done: "Concluído"
  }

  const handleEdit = () => {
    onEdit(task)
    onOpenChange(false)
  }

  const handleDelete = () => {
    onDelete(task.id)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-xl font-semibold mb-2">
                {task.title}
              </DialogTitle>
              <div className="flex items-center gap-2">
                <PriorityBadge priority={task.priority as 'low' | 'medium' | 'high' | 'urgent'} />
                <Badge variant="outline" className="text-xs">
                  {statusLabels[task.status as keyof typeof statusLabels]}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-2 ml-4">
              <Button
                variant="outline"
                size="sm"
                onClick={handleEdit}
                className="flex items-center gap-2"
              >
                <Edit3 className="w-4 h-4" />
                Editar
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleDelete}
                className="flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Excluir
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Descrição */}
          {task.description && (
            <div className="space-y-2">
              <h3 className="font-medium text-sm">Descrição</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {task.description}
              </p>
            </div>
          )}

          <Separator />

          {/* Informações do Projeto */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {task.project && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <FolderOpen className="w-4 h-4 text-muted-foreground" />
                  Projeto
                </div>
                <p className="text-sm text-muted-foreground pl-6">{task.project}</p>
              </div>
            )}

            {task.estimated_time && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  Tempo Estimado
                </div>
                <p className="text-sm text-muted-foreground pl-6">{task.estimated_time}</p>
              </div>
            )}

            {task.due_date && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  Data de Vencimento
                </div>
                <p className="text-sm text-muted-foreground pl-6">
                  {format(new Date(task.due_date), "PPP", { locale: ptBR })}
                </p>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                Criado em
              </div>
              <p className="text-sm text-muted-foreground pl-6">
                {format(new Date(task.created_at), "PPP", { locale: ptBR })}
              </p>
            </div>
          </div>

          {/* Tags */}
          {task.tags && task.tags.length > 0 && (
            <>
              <Separator />
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Tag className="w-4 h-4 text-muted-foreground" />
                  Tags
                </div>
                <div className="flex flex-wrap gap-2 pl-6">
                  {task.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}