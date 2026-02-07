"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import TaskList from "@/components/dashboard/task-list";
import EmptyState from "@/components/dashboard/empty-state";

export default function DashboardPage() {
  // Mock tasks data - will be replaced with actual data fetching
  const tasks = [
    {
      id: 1,
      title: "Complete project proposal",
      description: "Finish the project proposal document and send to stakeholders",
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 2,
      title: "Schedule team meeting",
      description: "Arrange a meeting with the team to discuss project timeline",
      completed: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Tasks</h1>
        <Button>+ Add Task</Button>
      </div>

      {tasks.length > 0 ? (
        <TaskList tasks={tasks} />
      ) : (
        <EmptyState />
      )}
    </motion.div>
  );
}
