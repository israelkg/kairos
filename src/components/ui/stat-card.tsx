import { ReactNode } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  change?: {
    value: number
    label: string
  }
  icon?: ReactNode
  variant?: "default" | "success" | "warning" | "focus" | "urgent"
  className?: string
}

export function StatCard({ 
  title, 
  value, 
  change, 
  icon, 
  variant = "default",
  className 
}: StatCardProps) {
  const variantStyles = {
    default: "border-border",
    success: "border-success/20 bg-success/5",
    warning: "border-warning/20 bg-warning/5", 
    focus: "border-focus/20 bg-focus/5",
    urgent: "border-urgent/20 bg-urgent/5"
  }

  const iconColors = {
    default: "text-muted-foreground",
    success: "text-success",
    warning: "text-warning",
    focus: "text-focus", 
    urgent: "text-urgent"
  }

  return (
    <Card className={cn(
      "transition-smooth hover:shadow-md",
      variantStyles[variant],
      className
    )}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              {title}
            </p>
            <p className="text-2xl font-bold">
              {value}
            </p>
            {change && (
              <p className={cn(
                "text-xs",
                change.value > 0 ? "text-success" : "text-urgent"
              )}>
                {change.value > 0 ? "+" : ""}{change.value}% {change.label}
              </p>
            )}
          </div>
          {icon && (
            <div className={cn("w-8 h-8", iconColors[variant])}>
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}