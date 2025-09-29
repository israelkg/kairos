import { KanbanCard } from "@/components/tasks/KanbanCard";
import { useMyDayTasks } from "@/hooks/useMyDayTasks";
import { useTasks } from "@/hooks/useTasks";
import { Sun } from "lucide-react";

export function MyDay() {
  const { tasks, loading: tasksLoading } = useTasks();
  const { myDayTaskIds, isLoading: myDayLoading } = useMyDayTasks();

  if (tasksLoading || myDayLoading) {
    return <div>Carregando tarefas...</div>;
  }

  const myDayTasks = tasks.filter(task => myDayTaskIds.includes(task.id));

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Sun className="w-8 h-8 text-blue-500" />
        <div>
          <h1 className="text-3xl font-bold">Meu Dia</h1>
          <p className="text-muted-foreground">
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
        </div>
      </div>
      
      {myDayTasks.length > 0 ? (
        <div className="space-y-4">
          {myDayTasks.map(task => (
            <KanbanCard key={task.id} task={task} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground">Nenhuma tarefa para hoje.</p>
          <p className="text-sm text-muted-foreground">Adicione tarefas à sua lista "Meu Dia" para vê-las aqui.</p>
        </div>
      )}
    </div>
  );
}