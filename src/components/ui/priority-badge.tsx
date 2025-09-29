import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type Priority = "urgent" | "high" | "medium" | "low"

interface PriorityBadgeProps {
  priority: Priority
  className?: string
}

const priorityConfig = {
  urgent: {
    label: "Urgente",
    className: "bg-urgent text-urgent-foreground hover:bg-urgent/90"
  },
  high: {
    label: "Alta",
    className: "bg-warning text-warning-foreground hover:bg-warning/90"
  },
  medium: {
    label: "Média", 
    className: "bg-focus text-focus-foreground hover:bg-focus/90"
  },
  low: {
    label: "Baixa",
    className: "bg-muted text-muted-foreground hover:bg-muted/90"
  }
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  const config = priorityConfig[priority]
  
  return (
    <Badge 
      variant="secondary" 
      className={cn(config.className, className)}
    >
      {config.label}
    </Badge>
  )
}