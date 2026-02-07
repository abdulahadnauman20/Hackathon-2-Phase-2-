import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, SquarePenIcon, TrashIcon } from "lucide-react";
import { Task } from "@/types";
import { toast } from "sonner";
import confetti from 'canvas-confetti';
import React from 'react';

// Function to trigger confetti celebration
const triggerConfetti = () => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#4ade80', '#22d3ee', '#f87171', '#fbbf24'],
    ticks: 200
  });
};

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

const TaskCard = React.memo(function TaskCard({
  task,
  onToggleComplete,
  onEdit,
  onDelete
}: TaskCardProps) {
  const handleToggleComplete = () => {
    onToggleComplete(task.id);
    
    if (!task.completed) {
      // Celebrate when marking a task as completed
      triggerConfetti();
      toast.success(`Task "${task.title}" marked as completed!`);
    } else {
      toast.info(`Task "${task.title}" marked as pending`);
    }
  };

  const handleEdit = () => {
    onEdit(task.id);
  };

  const handleDelete = () => {
    onDelete(task.id);
    toast.success(`Task "${task.title}" deleted`);
  };

  return (
    <Card className={`group transition-all duration-200 hover:scale-[1.02] hover:shadow-md ${
      task.completed
        ? "bg-emerald-50/30 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800"
        : ""
    }`}>
      <CardContent className="p-4 flex items-start space-x-3">
        <Checkbox
          checked={task.completed}
          onCheckedChange={handleToggleComplete}
          className="mt-1"
        />

        <div className="flex-1 min-w-0">
          <h3 className={`font-medium truncate ${
            task.completed
              ? "line-through text-muted-foreground"
              : "text-foreground"
          }`}>
            {task.title}
          </h3>
          <p className={`text-sm mt-1 text-muted-foreground ${
            task.completed ? "line-through" : ""
          }`}>
            {task.description}
          </p>

          <div className="mt-2 flex items-center">
            <Badge
              variant={task.completed ? "secondary" : "outline"}
              className={task.completed ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300" : ""}
            >
              {task.completed ? "Completed" : "Pending"}
            </Badge>
          </div>
        </div>

        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleEdit}
            aria-label="Edit task"
          >
            <SquarePenIcon className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            aria-label="Delete task"
          >
            <TrashIcon className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
});