'use client';

import { FolderKanban, Plus } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useGetProjects } from '@/features/projects/api/use-get-projects';
import { ProjectAvatar } from '@/features/projects/components/project-avatar';
import { useCreateProjectModal } from '@/features/projects/hooks/use-create-project-modal';
import { useWorkspaceId } from '@/features/workspaces/hooks/use-workspace-id';
import { cn } from '@/lib/utils';

export const Projects = () => {
  const pathname = usePathname();
  const workspaceId = useWorkspaceId();

  const { open } = useCreateProjectModal();
  const { data: projects } = useGetProjects({
    workspaceId,
  });

  return (
    <div className="flex flex-col gap-y-1.5">
      <div className="flex items-center justify-between px-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Projects
        </p>

        <button
          onClick={open}
          title="Create Project"
          className="flex size-6 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white/70 hover:text-[#185FA5]"
        >
          <Plus className="size-4" />
        </button>
      </div>

      <div className="flex flex-col gap-y-1">
        {projects?.documents.map((project) => {
          const href = `/workspaces/${workspaceId}/projects/${project.$id}`;
          const isActive = pathname === href;

          return (
            <Link href={href} key={project.$id}>
              <div
                className={cn(
                  'group flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-all hover:bg-white/60 hover:text-slate-900',
                  isActive &&
                    'bg-white/85 font-semibold text-[#185FA5] shadow-sm ring-1 ring-[#185FA5]/20 backdrop-blur-md hover:bg-white/90 hover:text-[#185FA5]',
                )}
              >
                <ProjectAvatar image={project.imageUrl} name={project.name} className="size-6 rounded-lg" />
                <span className="truncate">{project.name}</span>
              </div>
            </Link>
          );
        })}

        {projects?.documents.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300/70 bg-white/30 px-3 py-5 text-center backdrop-blur-sm">
            <FolderKanban className="mb-1.5 size-5 text-slate-400" />
            <p className="text-xs text-slate-500">No projects yet</p>
          </div>
        )}
      </div>
    </div>
  );
};
