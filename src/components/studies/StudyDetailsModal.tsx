import { useState } from "react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { BookOpen, Target, Clock, Play, Edit3, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Study } from "@/hooks/useStudies"

interface StudyDetailsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  study: Study | null
  onEdit: (study: Study) => void
  onUpdateProgress: (id: string, completedLessons: number) => void
}

export function StudyDetailsModal({ 
  open, 
  onOpenChange, 
  study, 
  onEdit, 
  onUpdateProgress 
}: StudyDetailsModalProps) {
  const [newCompletedLessons, setNewCompletedLessons] = useState(0)

  if (!study) return null

  const currentCompletedLessons = study.completed_lessons || 0
  const totalLessons = study.total_lessons || 0
  const progress = study.progress || 0

  const handleEdit = () => {
    onEdit(study)
    onOpenChange(false)
  }

  const handleUpdateProgress = () => {
    const updatedLessons = Math.max(0, Math.min(totalLessons, currentCompletedLessons + newCompletedLessons))
    onUpdateProgress(study.id, updatedLessons)
    setNewCompletedLessons(0)
  }

  const handleQuickUpdate = (increment: number) => {
    const updatedLessons = Math.max(0, Math.min(totalLessons, currentCompletedLessons + increment))
    onUpdateProgress(study.id, updatedLessons)
  }

  const remainingLessons = totalLessons - currentCompletedLessons

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-xl font-semibold mb-2 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                {study.title}
              </DialogTitle>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="px-2 py-1 bg-secondary rounded-md">{study.category}</span>
                <span>Criado em {format(new Date(study.created_at), "PPP", { locale: ptBR })}</span>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleEdit}
              className="flex items-center gap-2"
            >
              <Edit3 className="w-4 h-4" />
              Editar
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Progresso Atual */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Progresso do Curso</h3>
              <span className="text-2xl font-bold text-primary">{progress}%</span>
            </div>
            
            <Progress value={progress} className="h-3" />
            
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>{currentCompletedLessons} de {totalLessons} aulas concluídas</span>
              <span>{remainingLessons} aulas restantes</span>
            </div>
          </div>

          <Separator />

          {/* Atualizar Progresso */}
          <div className="space-y-4">
            <h3 className="font-medium flex items-center gap-2">
              <Play className="w-4 h-4" />
              Continuar Estudos
            </h3>
            
            <div className="bg-secondary/50 p-4 rounded-lg space-y-4">
              <p className="text-sm text-muted-foreground">
                Você está na aula <strong>{currentCompletedLessons + 1}</strong> de <strong>{totalLessons}</strong>
              </p>
              
              {/* Botões de ação rápida */}
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickUpdate(1)}
                  disabled={currentCompletedLessons >= totalLessons}
                  className="flex items-center gap-2"
                >
                  <Plus className="w-3 h-3" />
                  Concluir 1 aula
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickUpdate(-1)}
                  disabled={currentCompletedLessons <= 0}
                  className="flex items-center gap-2"
                >
                  <Minus className="w-3 h-3" />
                  Reverter 1 aula
                </Button>
              </div>

              {/* Atualização customizada */}
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={newCompletedLessons}
                  onChange={(e) => setNewCompletedLessons(parseInt(e.target.value) || 0)}
                  placeholder="Nº de aulas"
                  className="w-32"
                  min={-currentCompletedLessons}
                  max={remainingLessons}
                />
                <Button
                  onClick={handleUpdateProgress}
                  disabled={newCompletedLessons === 0}
                  className="bg-gradient-primary text-white"
                >
                  Atualizar Progresso
                </Button>
              </div>
              
              <p className="text-xs text-muted-foreground">
                Use números positivos para avançar ou negativos para voltar
              </p>
            </div>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-success/10 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-success-foreground">
                {currentCompletedLessons}
              </div>
              <div className="text-sm text-muted-foreground">Aulas Concluídas</div>
            </div>
            
            <div className="bg-gradient-focus/10 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-focus-foreground">
                {remainingLessons}
              </div>
              <div className="text-sm text-muted-foreground">Aulas Restantes</div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}