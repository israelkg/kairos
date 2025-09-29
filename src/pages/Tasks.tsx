import { useState, useMemo } from "react"

// UI Components
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PriorityBadge } from "@/components/ui/priority-badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

// Hooks
import { useTasks, Task } from "@/hooks/useTasks"
import { useToast } from "@/hooks/use-toast"

// Components
import { KanbanBoard } from "@/components/tasks/KanbanBoard"
import { TaskFormModal } from "@/components/tasks/TaskFormModal"
import { TaskDetailsModal } from "@/components/tasks/TaskDetailsModal"

// Icons
import { Plus, Filter, Search, Clock, Calendar, MoreHorizontal } from "lucide-react"


const kanbanColumns = [
  { id: "todo", title: "Para Fazer" },
  { id: "in_progress", title: "Em Progresso" },
  { id: "review", title: "Revisão" },
  { id: "done", title: "Concluído" }
]

export default function Tasks() {
  const [view, setView] = useState<"kanban" | "list">("kanban")
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const { tasks, loading, createTask, updateTask, deleteTask } = useTasks()
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState('');

  const [filters, setFilters] = useState({
    priority: 'all',
    project: 'all',
  });

  const uniqueProjects = useMemo(() => {
    const projects = tasks.map(task => task.project).filter(Boolean);
    return ['all', ...Array.from(new Set(projects as string[]))];
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    let tempTasks = tasks;

    if (searchTerm) {
      tempTasks = tempTasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (task.project && task.project.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (task.tags && task.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
      );
    }

    if (filters.priority !== 'all') {
      tempTasks = tempTasks.filter(task =>
        task.priority.toLowerCase() === filters.priority.toLowerCase()
      );
    }

    if (filters.project !== 'all') {
      tempTasks = tempTasks.filter(task =>
        task.project?.toLowerCase() === filters.project.toLowerCase()
      );
    }

    return tempTasks;
  }, [tasks, searchTerm, filters]);

  const handleFilterChange = (filterType: 'priority' | 'project', value: string) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [filterType]: value,
    }));
  };

  const handleStatusChange = async (task: Task, newStatus: string) => {
    try {
      await updateTask(task.id, { status: newStatus as Task['status'] })
    } catch (error) {
      console.error('Error updating task status:', error)
    }
  }

  const handleDeleteTask = async (taskId: string) => {
    try {
      await deleteTask(taskId)
    } catch (error) {
      console.error('Error deleting task:', error)
    }
  }

  const handleCreateTask = async (data: any) => {
    try {
      await createTask(data)
    } catch (error) {
      console.error('Error creating task:', error)
    }
  }

  const handleEditTask = async (data: any) => {
    if (!selectedTask) return
    try {
      await updateTask(selectedTask.id, data)
      setSelectedTask(null)
    } catch (error) {
      console.error('Error updating task:', error)
    }
  }

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task)
    setShowDetailsModal(true)
  }

  const handleEditFromDetails = (task: Task) => {
    setSelectedTask(task)
    setShowEditModal(true)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Carregando tarefas...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gerenciador de Tarefas</h1>
          <p className="text-muted-foreground mt-1">
            Organize e priorize suas atividades com inteligência
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            className="bg-gradient-primary text-white"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Nova Tarefa
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Buscar por título, projeto, tag..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                Filtros
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64" align="start">
              <div className="space-y-4">
                <h4 className="font-medium leading-none">Filtros</h4>
                <div className="space-y-2">
                  <Label htmlFor="priority-filter">Prioridade</Label>
                  <Select value={filters.priority} onValueChange={(value) => handleFilterChange('priority', value)}>
                    <SelectTrigger id="priority-filter">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas</SelectItem>
                      <SelectItem value="urgent">Urgente</SelectItem>
                      <SelectItem value="high">Alta</SelectItem>
                      <SelectItem value="medium">Média</SelectItem>
                      <SelectItem value="low">Baixa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project-filter">Projeto</Label>
                  <Select value={filters.project} onValueChange={(value) => handleFilterChange('project', value)}>
                    <SelectTrigger id="project-filter">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {uniqueProjects.map(project => (
                        <SelectItem key={project} value={project}>
                          {project === 'all' ? 'Todos' : project}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <Tabs value={view} onValueChange={(v) => setView(v as "kanban" | "list")}>
          <TabsList>
            <TabsTrigger value="kanban">Kanban</TabsTrigger>
            <TabsTrigger value="list">Lista</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <Tabs value={view} className="space-y-6">
        <TabsContent value="kanban">
          <KanbanBoard tasks={filteredTasks} onTaskClick={handleTaskClick}
            onStatusChange={handleStatusChange} onDeleteTask={handleDeleteTask}
          />
        </TabsContent>

        <TabsContent value="list">
          <Card className="gradient-card border-border/50">
            <CardContent className="p-0">
              <div className="divide-y">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 hover:bg-muted/50 transition-smooth cursor-pointer"
                    onClick={() => handleTaskClick(task)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="font-medium">{task.title}</h3>
                          <PriorityBadge priority={task.priority as 'low' | 'medium' | 'high' | 'urgent'} />
                          <Badge variant="outline" className="text-xs">
                            {task.status.replace('_', ' ')}
                          </Badge>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                <MoreHorizontal className="w-3 h-3" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {kanbanColumns
                                .filter(col => col.id !== task.status)
                                .map(col => (
                                  <DropdownMenuItem
                                    key={col.id}
                                    onClick={() => handleStatusChange(task, col.id)}
                                  >
                                    Mover para {col.title}
                                  </DropdownMenuItem>
                                ))}
                              <DropdownMenuItem
                                onClick={() => handleDeleteTask(task.id)}
                                className="text-destructive"
                              >
                                Excluir
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>

                        <p className="text-sm text-muted-foreground">
                          {task.description}
                        </p>

                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          {task.project && <span>📁 {task.project}</span>}
                          {task.estimated_time && (
                            <div className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              <span>{task.estimated_time}</span>
                            </div>
                          )}
                          {task.due_date && (
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              <span>{new Date(task.due_date).toLocaleDateString()}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex gap-1">
                          {task.tags?.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <TaskFormModal open={showCreateModal} onOpenChange={setShowCreateModal} onSubmit={handleCreateTask}/>
      <TaskFormModal open={showEditModal} onOpenChange={setShowEditModal} 
        onSubmit={handleEditTask} task={selectedTask} isEditing={true}
      />
      <TaskDetailsModal open={showDetailsModal} onOpenChange={setShowDetailsModal} task={selectedTask}
        onEdit={handleEditFromDetails} onDelete={handleDeleteTask}
      />
    </div >
  )
}