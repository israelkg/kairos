import { Calendar, Clock, Target, TrendingUp, BookOpen, CheckCircle2, AlertCircle, Star, PlayCircle, CheckSquare, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/ui/stat-card"
import { PriorityBadge } from "@/components/ui/priority-badge"
import { useTasks } from "@/hooks/useTasks"
import { useStudies } from "@/hooks/useStudies"
import productivityHero from "@/assets/productivity-hero.jpg"

// Mock data
const todayTasks = [
  {
    id: 1,
    title: "Implementar checkout do e-commerce",
    project: "Trabalho",
    priority: "urgent" as const,
    estimatedTime: "4h",
    tags: ["work", "frontend"]
  },
  {
    id: 2,
    title: "Estudar TypeScript - Generics",
    project: "Estudos",
    priority: "high" as const,
    estimatedTime: "1h 30m",
    tags: ["study", "typescript"]
  },
  {
    id: 3,
    title: "Revisar projeto com colega",
    project: "Faculdade",
    priority: "medium" as const,
    estimatedTime: "45m",
    tags: ["college", "review"]
  }
]

const studyProgress = [
  { module: "TypeScript Basics", progress: 85, color: "bg-success" },
  { module: "Advanced React", progress: 60, color: "bg-focus" },
  { module: "Inglês - Grammar", progress: 40, color: "bg-warning" },
]

export default function Dashboard() {
  const { tasks, loading: tasksLoading } = useTasks()
  const { studies, loading: studiesLoading } = useStudies()

  const completedTasks = tasks.filter(task => task.status === 'done').length
  const urgentTasks = tasks.filter(task => task.priority === 'urgent' && task.status !== 'done').slice(0, 3)
  const averageProgress = studies.length > 0 
    ? Math.round(studies.reduce((sum, study) => sum + study.progress, 0) / studies.length)
    : 0
  const hoursStudied = studies.reduce((sum, study) => sum + (study.completed_lessons * 0.5), 0) // Estimating 30min per lesson
  
  if (tasksLoading || studiesLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Carregando dashboard...</div>
      </div>
    )
  }
  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-2xl mb-6">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${productivityHero})` }}
        />
        <div className="relative bg-gradient-primary p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Bom dia, Israel! 👋
              </h1>
              <p className="text-white/80 text-lg">
                Você tem 8 tarefas para hoje e 3 sessões de estudo agendadas
              </p>
            </div>
            <Button className="bg-white/10 backdrop-blur-sm text-white border-white/20 hover:bg-white/20 shadow-lg">
              <PlayCircle className="w-4 h-4 mr-2" />
              Iniciar Foco
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Tarefas Concluídas"
          value={completedTasks.toString()}
          change={{ value: completedTasks > 0 ? 100 : 0, label: "total" }}
          icon={<CheckCircle2 className="w-5 h-5" />}
        />
        <StatCard
          title="Horas de Estudo"
          value={hoursStudied.toFixed(1)}
          change={{ value: hoursStudied > 0 ? 100 : 0, label: "estimado" }}
          icon={<Clock className="w-5 h-5" />}
        />
        <StatCard
          title="Progresso Médio"
          value={`${averageProgress}%`}
          change={{ value: averageProgress, label: "dos estudos" }}
          icon={<Star className="w-5 h-5" />}
        />
        <StatCard
          title="Cursos Ativos"
          value={studies.length.toString()}
          change={{ value: studies.length > 0 ? 100 : 0, label: "em andamento" }}
          icon={<Target className="w-5 h-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Priority Tasks */}
        <Card className="gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-focus" />
              Tarefas Prioritárias - Hoje
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
                  {urgentTasks.length > 0 ? urgentTasks.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-3 border border-border/50 rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{task.title}</h4>
                        <p className="text-xs text-muted-foreground">{task.project}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <PriorityBadge priority={task.priority as 'low' | 'medium' | 'high' | 'urgent'} />
                        {task.due_date && (
                          <Badge variant="outline" className="text-xs">
                            {new Date(task.due_date).toLocaleDateString()}
                          </Badge>
                        )}
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-6 text-muted-foreground">
                      <p>Nenhuma tarefa urgente no momento!</p>
                    </div>
                  )}
            <Button variant="outline" className="w-full mt-4">
              Ver Todas as Tarefas
            </Button>
          </CardContent>
        </Card>

        {/* Study Progress */}
        <Card className="gradient-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-success" />
              Progresso dos Estudos
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
                  {studies.length > 0 ? studies.slice(0, 3).map((study) => (
                    <div key={study.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-sm">{study.title}</h4>
                        <span className="text-xs text-muted-foreground">
                          {study.completed_lessons}/{study.total_lessons} aulas
                        </span>
                      </div>
                      <Progress value={study.progress} className="h-2" />
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">{study.progress}% concluído</span>
                        <Button size="sm" variant="outline" className="h-6 px-2">
                          <BookOpen className="w-3 h-3 mr-1" />
                          Continuar
                        </Button>
                      </div>
                    </div>
                  )) : (
                    <div className="text-center py-6 text-muted-foreground">
                      <p>Nenhum estudo em andamento</p>
                    </div>
                  )}
            <Button variant="outline" className="w-full mt-4">
              <Zap className="w-4 h-4 mr-2" />
              Continuar Estudando
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="gradient-card border-border/50">
        <CardHeader>
          <CardTitle>Ações Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <CheckSquare className="w-6 h-6 mb-2 text-focus" />
              Nova Tarefa
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <BookOpen className="w-6 h-6 mb-2 text-success" />
              Sessão de Estudo
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Target className="w-6 h-6 mb-2 text-warning" />
              Definir Meta
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Calendar className="w-6 h-6 mb-2 text-primary" />
              Agendar Bloco
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}