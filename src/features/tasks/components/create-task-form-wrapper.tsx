import { Loader2 } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { useGetMembers } from '@/features/members/api/use-get-members';
import { useGetProjects } from '@/features/projects/api/use-get-projects';
import type { TaskStatus } from '@/features/tasks/types';
import { useWorkspaceId } from '@/features/workspaces/hooks/use-workspace-id';

import { CreateTaskForm } from './create-task-form';

interface CreateTaskFormWrapperProps {
  initialStatus?: TaskStatus | null;
  onCancel: () => void;
}

export const CreateTaskFormWrapper = ({ initialStatus, onCancel }: CreateTaskFormWrapperProps) => {
  const workspaceId = useWorkspaceId();

  const { data: projects, isLoading: isLoadingProjects } = useGetProjects({ workspaceId });
  const { data: members, isLoading: isLoadingMembers } = useGetMembers({ workspaceId });

  const projectOptions = projects?.documents.map((project) => ({
    id: project.$id,
    name: project.name,
    imageUrl: project.imageUrl,
  }));

  const memberOptions = members?.documents.map((member) => ({
    id: member.$id,
    name: member.name,
  }));

  const isLoading = isLoadingMembers || isLoadingProjects;

  if (isLoading) {
    return (
      <Card className="h-[380px] w-full border-none bg-transparent shadow-none backdrop-blur-none">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#185FA5] via-blue-500 to-[#D85A30]" />
        <CardContent className="flex h-full flex-col items-center justify-center gap-2">
          <Loader2 className="size-6 animate-spin text-[#185FA5]" />
          <p className="text-xs font-medium text-slate-500">Loading workspace options...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <CreateTaskForm
      initialStatus={initialStatus}
      onCancel={onCancel}
      projectOptions={projectOptions ?? []}
      memberOptions={memberOptions ?? []}
    />
  );
};
