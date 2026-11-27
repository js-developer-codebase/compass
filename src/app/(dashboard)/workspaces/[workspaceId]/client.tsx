'use client';

import { formatDistanceToNow } from 'date-fns';
import {
  ArrowRight,
  CalendarIcon,
  CheckSquare,
  FolderKanban,
  PlusIcon,
  SettingsIcon,
  Users,
} from 'lucide-react';
import Link from 'next/link';

import { Analytics } from '@/components/analytics';
import { PageError } from '@/components/page-error';
import { PageLoader } from '@/components/page-loader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useGetMembers } from '@/features/members/api/use-get-members';
import { MemberAvatar } from '@/features/members/components/member-avatar';
import type { Member } from '@/features/members/types';
import { useGetProjects } from '@/features/projects/api/use-get-projects';
import { ProjectAvatar } from '@/features/projects/components/project-avatar';
import { useCreateProjectModal } from '@/features/projects/hooks/use-create-project-modal';
import type { Project } from '@/features/projects/types';
import { useGetTasks } from '@/features/tasks/api/use-get-tasks';
import { useCreateTaskModal } from '@/features/tasks/hooks/use-create-task-modal';
import type { PopulatedTask } from '@/features/tasks/types';
import { useGetWorkspaceAnalytics } from '@/features/workspaces/api/use-get-workspace-analytics';
import { useWorkspaceId } from '@/features/workspaces/hooks/use-workspace-id';
import { snakeCaseToTitleCase } from '@/lib/utils';

export const WorkspaceIdClient = () => {
  const workspaceId = useWorkspaceId();

  const { data: workspaceAnalytics, isLoading: isLoadingAnalytics } = useGetWorkspaceAnalytics({ workspaceId });
  const { data: tasks, isLoading: isLoadingTasks } = useGetTasks({ workspaceId });
  const { data: projects, isLoading: isLoadingProjects } = useGetProjects({ workspaceId });
  const { data: members, isLoading: isLoadingMembers } = useGetMembers({ workspaceId });

  const isLoading = isLoadingAnalytics || isLoadingTasks || isLoadingProjects || isLoadingMembers;

  if (isLoading) return <PageLoader />;
  if (!workspaceAnalytics || !tasks || !projects || !members) return <PageError message="Failed to load workspace data." />;

  return (
    <div className="flex h-full flex-col space-y-6">
      <Analytics data={workspaceAnalytics} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <TaskList data={tasks.documents.slice(0, 4)} total={tasks.total} />

        <div className="flex flex-col gap-6">
          <ProjectList data={projects.documents} total={projects.total} />
          <MemberList data={members.documents} total={members.total} />
        </div>
      </div>
    </div>
  );
};

interface TaskListProps {
  data: PopulatedTask[];
  total: number;
}

export const TaskList = ({ data, total }: TaskListProps) => {
  const workspaceId = useWorkspaceId();
  const { open: createTask } = useCreateTaskModal();

  return (
    <div className="flex flex-col rounded-2xl border border-white/80 bg-white/15 p-6 shadow-[0_8px_32px_0_rgba(15,23,42,0.05),inset_0_1px_0_0_rgba(255,255,255,0.85)] ring-1 ring-slate-900/[0.04] backdrop-blur-[2px]">
      <div className="flex items-center justify-between pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-blue-500/15 text-[#185FA5] ring-1 ring-white/80">
            <CheckSquare className="size-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">Recent Tasks</h2>
              <span className="rounded-full bg-white/40 px-2 py-0.5 text-xs font-semibold text-slate-800 ring-1 ring-white/80">
                {total}
              </span>
            </div>
            <p className="text-xs text-slate-600">Latest tasks across your workspace</p>
          </div>
        </div>

        <Button
          title="Create Task"
          size="sm"
          onClick={() => createTask()}
          className="h-9 rounded-xl border-none bg-gradient-to-r from-[#185FA5] to-blue-600 px-3.5 text-xs font-semibold text-white shadow-sm shadow-blue-600/15 hover:from-blue-700 hover:to-blue-600"
        >
          <PlusIcon className="mr-1 size-3.5" />
          New Task
        </Button>
      </div>

      <div className="mb-4 h-px bg-white/60" />

      <ul className="flex flex-1 flex-col gap-y-3">
        {data.map((task) => (
          <li key={task.$id}>
            <Link href={`/workspaces/${workspaceId}/tasks/${task.$id}`}>
              <Card className="group rounded-xl border border-white/80 bg-white/20 shadow-sm backdrop-blur-[2px] transition-all hover:border-white hover:bg-white/45 hover:shadow-md">
                <CardContent className="flex items-center justify-between gap-4 p-4">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-[#185FA5]">
                        {task.name}
                      </p>
                      <Badge variant={task.status} className="px-2 py-0.5 text-[10px]">
                        {snakeCaseToTitleCase(task.status)}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600">
                      {task.project && (
                        <div className="flex items-center gap-1.5 font-medium text-slate-800">
                          <ProjectAvatar
                            name={task.project.name}
                            image={task.project.imageUrl}
                            className="size-4 rounded"
                            fallbackClassName="text-[9px]"
                          />
                          <span className="truncate">{task.project.name}</span>
                        </div>
                      )}

                      <span aria-hidden className="text-slate-400">•</span>

                      <div className="flex items-center text-slate-600">
                        <CalendarIcon className="mr-1 size-3.5 text-slate-500" />
                        <span className="truncate">
                          Due {formatDistanceToNow(new Date(task.dueDate), { addSuffix: true })}
                        </span>
                      </div>
                    </div>
                  </div>

                  <ArrowRight className="size-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-[#185FA5]" />
                </CardContent>
              </Card>
            </Link>
          </li>
        ))}

        {data.length === 0 && (
          <li className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-white/80 bg-white/15 py-10 text-center">
            <CheckSquare className="mb-2 size-8 text-slate-400" />
            <p className="text-sm font-medium text-slate-700">No tasks created yet</p>
            <p className="mt-0.5 text-xs text-slate-500">Create your first task to start tracking work.</p>
          </li>
        )}
      </ul>

      <Button
        variant="secondary"
        className="group mt-5 h-10 w-full rounded-xl border-white/80 bg-white/25 text-xs font-semibold text-slate-800 shadow-sm hover:border-white hover:bg-white/50"
        asChild
      >
        <Link href={`/workspaces/${workspaceId}/tasks`}>
          View All Tasks
          <ArrowRight className="ml-1.5 size-3.5 text-slate-600 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-900" />
        </Link>
      </Button>
    </div>
  );
};

interface ProjectListProps {
  data: Project[];
  total: number;
}

export const ProjectList = ({ data, total }: ProjectListProps) => {
  const workspaceId = useWorkspaceId();
  const { open: createProject } = useCreateProjectModal();

  return (
    <div className="flex flex-col rounded-2xl border border-white/80 bg-white/15 p-6 shadow-[0_8px_32px_0_rgba(15,23,42,0.05),inset_0_1px_0_0_rgba(255,255,255,0.85)] ring-1 ring-slate-900/[0.04] backdrop-blur-[2px]">
      <div className="flex items-center justify-between pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 ring-1 ring-white/80">
            <FolderKanban className="size-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">Projects</h2>
              <span className="rounded-full bg-white/40 px-2 py-0.5 text-xs font-semibold text-slate-800 ring-1 ring-white/80">
                {total}
              </span>
            </div>
            <p className="text-xs text-slate-600">Active workspace initiatives</p>
          </div>
        </div>

        <Button
          title="Create Project"
          variant="secondary"
          size="sm"
          onClick={createProject}
          className="h-9 rounded-xl border-white/80 bg-white/25 px-3 text-xs font-semibold text-slate-800 shadow-sm hover:border-white hover:bg-white/50"
        >
          <PlusIcon className="mr-1 size-3.5 text-slate-700" />
          New Project
        </Button>
      </div>

      <div className="mb-4 h-px bg-white/60" />

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {data.map((project) => (
          <li key={project.$id}>
            <Link href={`/workspaces/${workspaceId}/projects/${project.$id}`}>
              <Card className="group rounded-xl border border-white/80 bg-white/20 shadow-sm backdrop-blur-[2px] transition-all hover:border-white hover:bg-white/45 hover:shadow-md">
                <CardContent className="flex items-center justify-between gap-3 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <ProjectAvatar
                      name={project.name}
                      image={project.imageUrl}
                      className="size-10 shrink-0 rounded-xl shadow-sm"
                      fallbackClassName="text-sm rounded-xl"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-[#185FA5]">
                        {project.name}
                      </p>
                      <p className="text-xs text-slate-600">View board & tasks</p>
                    </div>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-[#185FA5]" />
                </CardContent>
              </Card>
            </Link>
          </li>
        ))}

        {data.length === 0 && (
          <li className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed border-white/80 bg-white/15 py-8 text-center">
            <FolderKanban className="mb-2 size-7 text-slate-400" />
            <p className="text-sm font-medium text-slate-700">No projects found</p>
            <p className="mt-0.5 text-xs text-slate-500">Create a project to organize your tasks.</p>
          </li>
        )}
      </ul>
    </div>
  );
};

interface MemberListProps {
  data: Member[];
  total: number;
}

export const MemberList = ({ data, total }: MemberListProps) => {
  const workspaceId = useWorkspaceId();

  return (
    <div className="flex flex-col rounded-2xl border border-white/80 bg-white/15 p-6 shadow-[0_8px_32px_0_rgba(15,23,42,0.05),inset_0_1px_0_0_rgba(255,255,255,0.85)] ring-1 ring-slate-900/[0.04] backdrop-blur-[2px]">
      <div className="flex items-center justify-between pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-orange-500/15 text-[#D85A30] ring-1 ring-white/80">
            <Users className="size-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900">Team Members</h2>
              <span className="rounded-full bg-white/40 px-2 py-0.5 text-xs font-semibold text-slate-800 ring-1 ring-white/80">
                {total}
              </span>
            </div>
            <p className="text-xs text-slate-600">People collaborating in this workspace</p>
          </div>
        </div>

        <Button
          title="Manage Members"
          variant="secondary"
          size="sm"
          className="h-9 rounded-xl border-white/80 bg-white/25 px-3 text-xs font-semibold text-slate-800 shadow-sm hover:border-white hover:bg-white/50"
          asChild
        >
          <Link href={`/workspaces/${workspaceId}/members`}>
            <SettingsIcon className="mr-1.5 size-3.5 text-slate-700" />
            Manage
          </Link>
        </Button>
      </div>

      <div className="mb-4 h-px bg-white/60" />

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((member) => (
          <li key={member.$id}>
            <Card className="overflow-hidden rounded-xl border border-white/80 bg-white/20 shadow-sm backdrop-blur-[2px] transition-all hover:border-white hover:bg-white/45 hover:shadow-md">
              <CardContent className="flex items-center gap-3 p-3.5">
                <MemberAvatar
                  name={member.name}
                  className="size-10 shrink-0 border-blue-600/15"
                  fallbackClassName="bg-blue-500/15 text-[#185FA5] text-sm font-bold"
                />

                <div className="flex min-w-0 flex-col">
                  <p className="truncate text-sm font-semibold text-slate-900">{member.name}</p>
                  <p className="truncate text-xs text-slate-600">{member.email}</p>
                </div>
              </CardContent>
            </Card>
          </li>
        ))}

        {data.length === 0 && (
          <li className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed border-white/80 bg-white/15 py-8 text-center">
            <Users className="mb-2 size-7 text-slate-400" />
            <p className="text-sm font-medium text-slate-700">No members found</p>
          </li>
        )}
      </ul>
    </div>
  );
};
