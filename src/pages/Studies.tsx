import { useState } from "react"
import { Play, BookOpen, Trophy, Target, Plus, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useStudies, Study } from "@/hooks/useStudies"
import { useToast } from "@/hooks/use-toast"
import { StudyFormModal } from "@/components/studies/StudyFormModal"
import { StudyDetailsModal } from "@/components/studies/StudyDetailsModal"

const categoryIcons = {
  typescript: "📘",
  react: "⚛️", 
  english: "🇺🇸",
  backend: "🔧",
  javascript: "📚",
  css: "🎨"
}

export default function Studies() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [selectedStudy, setSelectedStudy] = useState<Study | null>(null)
  const { studies, loading, createStudy, updateProgress } = useStudies()
  const { toast } = useToast()

  const handleContinueStudy = async (studyId: string) => {
    const study = studies.find(s => s.id === studyId)
    if (!study) return

    if (study.completed_lessons < study.total_lessons) {
      await updateProgress(studyId, study.completed_lessons + 1)
    } else {
      toast({
        title: "Curso concluído!",
        description: "Você já finalizou este curso."
      })
    }
  }

  const handleCreateStudy = async (data: any) => {
    try {
      await createStudy(data)
    } catch (error) {
      console.error('Error creating study:', error)
    }
  }

  const handleEditStudy = async (data: any) => {
    if (!selectedStudy) return
    try {
      // Note: We would need an updateStudy function for this
      console.log('Update study:', data)
      setSelectedStudy(null)
    } catch (error) {
      console.error('Error updating study:', error)
    }
  }

  const handleStudyClick = (study: Study) => {
    setSelectedStudy(study)
    setShowDetailsModal(true)
  }

  const handleEditFromDetails = (study: Study) => {
    setSelectedStudy(study)
    setShowEditModal(true)
  }

  const filteredStudies = selectedCategory === "all" 
    ? studies 
    : studies.filter(study => study.category === selectedCategory)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Carregando estudos...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Centro de Estudos</h1>
          <p className="text-muted-foreground mt-1">
            Desenvolva suas habilidades e acompanhe seu progresso
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowCreateModal(true)}
          >
            <Target className="w-4 h-4 mr-2" />
            Definir Meta
          </Button>
          <Button 
            className="bg-gradient-primary text-white"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Curso
          </Button>
        </div>
      </div>

      {/* Study Categories */}
      <Card className="gradient-card border-border/50">
        <CardContent className="pt-6">
          <div className="flex gap-2 mb-6">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("all")}
              className={selectedCategory === "all" ? "bg-gradient-primary text-white" : ""}
            >
              Todos
            </Button>
            {Array.from(new Set(studies.map(s => s.category))).map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-gradient-primary text-white" : ""}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Button>
            ))}
          </div>

          {/* Study Modules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredStudies.map((study) => (
              <Card 
                key={study.id} 
                className="gradient-card border-border/50 hover:shadow-lg transition-smooth cursor-pointer"
                onClick={() => handleStudyClick(study)}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">
                        {categoryIcons[study.category as keyof typeof categoryIcons] || "📚"}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{study.title}</CardTitle>
                        <Badge variant="secondary" className="text-xs mt-1">
                          {study.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {study.progress}%
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {study.completed_lessons}/{study.total_lessons} aulas
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <Progress value={study.progress} className="h-2" />
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">
                        {study.completed_lessons >= study.total_lessons 
                          ? "Curso concluído!" 
                          : `Aula ${study.completed_lessons + 1} de ${study.total_lessons}`
                        }
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {study.completed_lessons >= study.total_lessons 
                          ? "Parabéns por finalizar!" 
                          : "Continue seus estudos"
                        }
                      </p>
                    </div>
                    
                    <Button 
                      size="sm" 
                      className="bg-gradient-primary text-white"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleContinueStudy(study.id)
                      }}
                      disabled={study.completed_lessons >= study.total_lessons}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      {study.completed_lessons >= study.total_lessons ? "Concluído" : "Continuar"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredStudies.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-medium mb-2">Nenhum curso encontrado</h3>
              <p className="text-muted-foreground mb-4">
                {selectedCategory === "all" 
                  ? "Você ainda não tem cursos. Que tal começar seu primeiro curso?"
                  : `Nenhum curso encontrado na categoria "${selectedCategory}"`
                }
              </p>
              <Button 
                className="bg-gradient-primary text-white"
                onClick={() => setShowCreateModal(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Curso
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="gradient-card border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-warning" />
            Modo Prática
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Pratique sem assistência de IA para desenvolver suas habilidades de forma independente
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-20 flex-col">
              <BookOpen className="w-6 h-6 mb-2 text-focus" />
              <span className="text-xs">Desafio TypeScript</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Target className="w-6 h-6 mb-2 text-success" />
              <span className="text-xs">Quiz Inglês</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col">
              <Trophy className="w-6 h-6 mb-2 text-warning" />
              <span className="text-xs">Exercício React</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Modais */}
      <StudyFormModal
        open={showCreateModal}
        onOpenChange={setShowCreateModal}
        onSubmit={handleCreateStudy}
      />

      <StudyFormModal
        open={showEditModal}
        onOpenChange={setShowEditModal}
        onSubmit={handleEditStudy}
        study={selectedStudy}
        isEditing={true}
      />

      <StudyDetailsModal
        open={showDetailsModal}
        onOpenChange={setShowDetailsModal}
        study={selectedStudy}
        onEdit={handleEditFromDetails}
        onUpdateProgress={updateProgress}
      />
    </div>
  )
}