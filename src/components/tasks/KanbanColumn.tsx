import { useDroppable } from "@dnd-kit/core";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { ReactNode } from "react";

interface KanbanColumnProps {
  id: string;
  title: string;
  taskCount: number;
  children: ReactNode;
}

export function KanbanColumn({
  id: columnId,
  title: columnTitle,
  taskCount: tasksInColumn,
  children: columnChildren
}: KanbanColumnProps) {

  const { setNodeRef } = useDroppable({ id: columnId });

  return (
    <div ref={setNodeRef as React.Ref<HTMLDivElement>}>
      <Card className="gradient-card border-border/50 h-full">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between text-sm font-medium">
            <span>{columnTitle}</span>
            <Badge className="text-xs">
              {tasksInColumn}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 min-h-[100px]">
          {columnChildren}
        </CardContent>
      </Card>
    </div>
  );
}