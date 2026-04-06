import TaskCard from "@/components/TaskCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="mb-6 text-3xl font-bold">Task Manager</h1>

      <div className="space-y-3">
        <TaskCard title="Buy milk" done={false} />
        <TaskCard title="Write tests" done={true} />
        <TaskCard title="Ship it" done={false} />
      </div>
    </main>
  );
}