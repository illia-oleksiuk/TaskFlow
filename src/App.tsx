import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AddTaskForm } from './components/AddTaskForm';
import { FilterBar } from './components/FilterBar';
import { TaskItem } from './components/TaskItem';
import { EmptyState } from './components/EmptyState';
import { useTasks } from './hooks/useTasks';
import type { Filter } from './types';

export default function App() {
  const { tasks, addTask, deleteTask, toggleTask } = useTasks();
  const [filter, setFilter] = useState<Filter>('all');

  const counts = useMemo(
    () => ({
      all: tasks.length,
      active: tasks.filter((t) => !t.completed).length,
      completed: tasks.filter((t) => t.completed).length,
    }),
    [tasks]
  );

  const visibleTasks = useMemo(
    () =>
      tasks.filter((t) =>
        filter === 'all' ? true : filter === 'active' ? !t.completed : t.completed
      ),
    [tasks, filter]
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-14">
        <header className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 shadow-lg shadow-emerald-600/25">
            <CheckCircle2 size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">TaskFlow</h1>
            <p className="text-sm text-slate-500">
              {counts.active} active · {counts.completed} completed
            </p>
          </div>
        </header>

        <section className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-xl shadow-slate-900/5 backdrop-blur sm:p-6">
          <AddTaskForm onAdd={addTask} />
          <div className="mt-4">
            <FilterBar active={filter} onChange={setFilter} counts={counts} />
          </div>
        </section>

        <section aria-label="Task list">
          {visibleTasks.length === 0 ? (
            <EmptyState filter={filter} />
          ) : (
            <ul className="flex flex-col gap-2">
              {visibleTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
