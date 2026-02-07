import { Button } from "@/components/ui/button";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="bg-muted rounded-full p-4 mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-clipboard-list"
        >
          <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <path d="M12 11h-4" />
          <path d="M12 16h-4" />
          <path d="M8 16h.01" />
        </svg>
      </div>
      <h3 className="text-lg font-medium mb-1">No tasks yet</h3>
      <p className="text-muted-foreground mb-4 text-center">
        Get started by creating your first task
      </p>
      <Button>+ Create your first task</Button>
    </div>
  );
}