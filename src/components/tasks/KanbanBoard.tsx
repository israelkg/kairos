import { useState } from "react"
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, useSensor, useSensors, PointerSensor, KeyboardSensor } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy, sortableKeyboardCoordinates } from "@dnd-kit/sortable"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Task } from "@/hooks/useTasks"
import { KanbanCard } from "./KanbanCard"
import { KanbanColumn } from "./KanbanColumn.tsx"

interface KanbanBoardProps {
  tasks: Task[]
  onTaskClick: (task: Task) => void
  onStatusChange: (task: Task, newStatus: string) => void
  onDeleteTask: (taskId: string) => void
}

const kanbanColumns = [
  { id: "todo", title: "Para Fazer" },
  { id: "in_progress", title: "Em Progresso" },
  { id: "review", title: "Revisão" },
  { id: "done", title: "Concluído" }
]

export function KanbanBoard({ tasks, onTaskClick, onStatusChange, onDeleteTask }: KanbanBoardProps) {
  const [activeTask, setActiveTask] = useState<Task | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event
    const task = tasks.find(t => t.id === active.id)
    setActiveTask(task || null)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over) {
      setActiveTask(null)
      return
    }

    const taskId = active.id as string
    const newStatus = over.id as string

    const task = tasks.find(t => t.id === taskId)

    if (task && task.status !== newStatus) {
      onStatusChange(task, newStatus)
    }

    setActiveTask(null)
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto">
        {kanbanColumns.map((column) => {
          const columnTasks = tasks.filter(task => task.status === column.id)

          return (
            <div key={column.id} className="w-72 md:w-80 flex-shrink-0">
            <KanbanColumn
              
              id={column.id}
              title={column.title}
              taskCount={columnTasks.length}
            >
              <SortableContext
                items={columnTasks.map(task => task.id)}
                strategy={verticalListSortingStrategy}
              >
                {columnTasks.map((task) => (
                  <KanbanCard
                    key={task.id}
                    task={task}
                    onClick={onTaskClick}
                    onStatusChange={onStatusChange}
                    onDelete={onDeleteTask}
                  />
                ))}
              </SortableContext>
            </KanbanColumn>
            </div>
          )
        })}

      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="rotate-3 scale-105">
            <KanbanCard
              task={activeTask}
              onClick={() => { }}
              onStatusChange={() => { }}
              onDelete={() => { }}
              isDragging
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}