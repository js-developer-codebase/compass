'use client';

import { Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useGetWorkspaces } from '@/features/workspaces/api/use-get-workspaces';
import { WorkspaceAvatar } from '@/features/workspaces/components/workspace-avatar';
import { useCreateWorkspaceModal } from '@/features/workspaces/hooks/use-create-workspace-modal';
import { useWorkspaceId } from '@/features/workspaces/hooks/use-workspace-id';

export const WorkspaceSwitcher = () => {
  const router = useRouter();
  const workspaceId = useWorkspaceId();

  const { open } = useCreateWorkspaceModal();
  const { data: workspaces } = useGetWorkspaces();

  const onSelect = (id: string) => {
    router.push(`/workspaces/${id}`);
  };

  return (
    <div className="flex flex-col gap-y-2">
      <div className="flex items-center justify-between px-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Workspaces
        </p>
        <button
          onClick={open}
          title="Create Workspace"
          className="flex size-6 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white/70 hover:text-[#185FA5]"
        >
          <Plus className="size-4" />
        </button>
      </div>

      <Select onValueChange={onSelect} value={workspaceId}>
        <SelectTrigger className="h-11 w-full rounded-xl border-white/80 bg-white/60 px-2.5 font-medium text-slate-800 shadow-sm backdrop-blur-md transition-all hover:border-white hover:bg-white/80 focus:ring-2 focus:ring-blue-600/15">
          <SelectValue placeholder="Select a workspace" />
        </SelectTrigger>

        <SelectContent className="rounded-xl border-white/80 bg-white/85 shadow-xl backdrop-blur-xl">
          {workspaces?.documents.map((workspace) => (
            <SelectItem
              key={workspace.$id}
              value={workspace.$id}
              className="cursor-pointer rounded-lg py-2 focus:bg-blue-50/70"
            >
              <div className="flex items-center justify-start gap-2.5 font-medium">
                <WorkspaceAvatar name={workspace.name} image={workspace.imageUrl} className="size-7" />
                <span className="truncate text-sm text-slate-800">{workspace.name}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
