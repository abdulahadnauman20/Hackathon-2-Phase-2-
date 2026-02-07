"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import TaskList from "@/components/dashboard/task-list";
import EmptyState from "@/components/dashboard/empty-state";
import { api } from "@/lib/api";
import { Task } from "@/types";
import { useUserSession } from "@/hooks/use-session";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, isLoading: sessionLoading } = useUserSession();
  const router = useRouter();

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const tasksData = await api.getTasks();
      setTasks(tasksData);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Check if user is authenticated before fetching tasks
    if (!sessionLoading) {
      if (!isAuthenticated) {
        // Redirect to login if not authenticated
        router.push('/login');
      } else {
        // Fetch tasks if authenticated
        fetchTasks();
      }
    }
  }, [isAuthenticated, sessionLoading, router]);

  const handleToggleComplete = async (id: number) => {
    try {
      const updatedTask = await api.toggleTaskComplete(id);
      setTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === id ? { ...task, completed: !task.completed } : task
        )
      );
    } catch (error) {
      console.error("Failed to toggle task completion:", error);
    }
  };

  const handleEdit = (id: number) => {
    // Implementation for editing a task
    console.log("Edit task with id:", id);
  };

  const handleDelete = async (id: number) => {
    try {
      await api.deleteTask(id);
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  if (sessionLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading...</p>
      </div>
    );
  }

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

      {!loading ? (
        tasks.length > 0 ? (
          <TaskList
            tasks={tasks}
            loading={false}
            onToggleComplete={handleToggleComplete}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ) : (
          <EmptyState />
        )
      ) : (
        <TaskList
          tasks={[]}
          loading={true}
          onToggleComplete={() => {}}
          onEdit={() => {}}
          onDelete={() => {}}
        />
      )}
    </motion.div>
  );
}