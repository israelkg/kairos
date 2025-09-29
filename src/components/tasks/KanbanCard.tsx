// Libraries
import React from "react"
import { getDateStatus } from "@/lib/utils"
import { cn } from "@/lib/utils"

// UI Components
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { PriorityBadge } from "@/components/ui/priority-badge"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

// Icons
import { Clock, Calendar, MoreHorizontal, Sun, Star, TriangleAlert } from "lucide-react"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

// Hooks
import { useMyDayTasks } from '@/hooks/useMyDayTasks';
import { Task } from "@/hooks/useTasks"


interface KanbanCardProps {
  task: Task
  onClick?: (task: Task) => void
  onStatusChange?: (task: Task, newStatus: string) => void
  onDelete?: (taskId: string) => void
  isDragging?: boolean
}

const kanbanColumns = [
  { id: "todo", title: "Para Fazer" },
  { id: "in_progress", title: "Em Progresso" },
  { id: "review", title: "Revisão" },
  { id: "done", title: "Concluído" }
]

export function KanbanCard({ task, onClick, onStatusChange, onDelete, isDragging }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ 
    id: task.id,
    data: {
      type: "Task",
      task,
    },
  })

  const { addToMyDay, removeFromMyDay, isTaskInMyDay } = useMyDayTasks();
  const isInMyDay = isTaskInMyDay(task.id);

  const handleMyDayToggle = () => {
    if (isInMyDay) {
      removeFromMyDay(task.id);
    } else {
      addToMyDay(task.id);
    }
  };

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.5 : 1,
  }

  if (isDragging) {
    return (
      <Card className="p-3 border-l-4 border-l-focus bg-card shadow-lg">
        <div className="space-y-2">
          <h3 className="font-medium text-sm line-clamp-2">
            {task.title}
          </h3>
        </div>
      </Card>
    )
  }

  const dateStatus = task.due_date ? getDateStatus(task.due_date) : 'normal';

  const dateClasses = cn('flex items-center gap-1 text-xs text-muted-foreground', {
    'text-red-600 font-semibold': dateStatus === 'atrasada',
    'text-blue-600 font-semibold': dateStatus === 'hoje',
    'text-yellow-600': dateStatus === 'em-breve',
  });

  return (
    <Card 
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="p-3 cursor-pointer hover:shadow-md transition-smooth border-l-4 border-l-focus"
      onClick={() => onClick(task)}
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <h3 className="font-medium text-sm line-clamp-2">
            {task.title}
          </h3>
          <div className="flex items-center gap-1">
            <PriorityBadge priority={task.priority as 'low' | 'medium' | 'high' | 'urgent'} />

            <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={handleMyDayToggle}>
            {isInMyDay ? (
              <Star className="w-4 h-4 text-blue-500 fill-blue-500" />
            ) : (
              <Sun className="w-4 h-4 text-muted-foreground hover:text-foreground" />
            )}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={(e) => e.stopPropagation()}>
                  <MoreHorizontal className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {kanbanColumns
                  .filter(col => col.id !== task.status)
                  .map(col => (
                    <DropdownMenuItem
                      key={col.id}
                      onClick={(e) => {
                        e.stopPropagation()
                        onStatusChange(task, col.id)
                      }}
                    >
                      Mover para {col.title}
                    </DropdownMenuItem>
                  ))}
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation()
                    onDelete(task.id)
                  }}
                  className="text-destructive"
                >
                  Excluir
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        
        <p className="text-xs text-muted-foreground line-clamp-2">
          {task.description}
        </p>
        
        <div className="flex items-center justify-between text-xs mt-2">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>{task.estimated_time}</span>
          </div>
        
          {task.due_date && (
            <div className={dateClasses}>
              {(dateStatus === 'atrasada' || dateStatus === 'em-breve' || dateStatus === 'hoje') && (
                <TriangleAlert className="w-3 h-3" />
              )}
              <Calendar className="w-3 h-3" />
              <span>{new Date(task.due_date).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1">
          {task.tags?.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {task.tags && task.tags.length > 2 && (
            <Badge variant="secondary" className="text-xs">
              +{task.tags.length - 2}
            </Badge>
          )}
        </div>
      </div>
    </Card>
  )
}