import { ClipboardList } from 'lucide-react';

interface EmptyStateProps {
  filter: string;
}

const MESSAGES: Record<string, { title: string; hint: string }> = {
  all: { title: 'No tasks yet', hint: 'Add your first task above to get started.' },
  active: { title: 'No active tasks', hint: 'Everything is done. Enjoy your day!' },
  completed: { title: 'Nothing completed yet', hint: 'Completed tasks will show up here.' },
};

export function EmptyState({ filter }: EmptyStateProps) {
  const message = MESSAGES[filter] ?? MESSAGES.all;

  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
        <ClipboardList size={22} className="text-slate-400" />
      </div>
      <p className="font-medium text-slate-600">{message.title}</p>
      <p className="text-sm text-slate-400">{message.hint}</p>
    </div>
  );
}
