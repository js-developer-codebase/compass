'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, CheckSquare, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { DatePicker } from '@/components/date-picker';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { MemberAvatar } from '@/features/members/components/member-avatar';
import { ProjectAvatar } from '@/features/projects/components/project-avatar';
import { useCreateTask } from '@/features/tasks/api/use-create-task';
import { createTaskSchema } from '@/features/tasks/schema';
import { TaskStatus } from '@/features/tasks/types';
import { useWorkspaceId } from '@/features/workspaces/hooks/use-workspace-id';
import { cn } from '@/lib/utils';

interface CreateTaskFormProps {
  initialStatus?: TaskStatus | null;
  onCancel?: () => void;
  projectOptions: { id: string; name: string; imageUrl?: string }[];
  memberOptions: { id: string; name: string }[];
}

export const CreateTaskForm = ({ initialStatus, onCancel, memberOptions, projectOptions }: CreateTaskFormProps) => {
  const router = useRouter();
  const workspaceId = useWorkspaceId();

  const { mutate: createTask, isPending } = useCreateTask();

  const createTaskForm = useForm<z.infer<typeof createTaskSchema>>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      name: '',
      dueDate: undefined,
      assigneeId: undefined,
      description: '',
      projectId: undefined,
      status: initialStatus ?? undefined,
      workspaceId,
    },
  });

  const onSubmit = (values: z.infer<typeof createTaskSchema>) => {
    createTask(
      {
        json: values,
      },
      {
        onSuccess: ({ data }) => {
          createTaskForm.reset();
          router.push(`/workspaces/${data.workspaceId}/tasks/${data.$id}`);
        },
      },
    );
  };

  return (
    <Card className="size-full overflow-hidden rounded-2xl border-none bg-transparent shadow-none backdrop-blur-none">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#185FA5] via-blue-500 to-[#D85A30]" />

      <CardHeader className="flex flex-row items-center gap-3.5 px-7 pb-5 pt-6">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-blue-500/15 text-[#185FA5] ring-1 ring-white/80">
          <CheckSquare className="size-5" />
        </div>
        <div className="space-y-0.5 pr-6">
          <CardTitle className="text-xl font-bold tracking-tight text-slate-900">
            Create a new task
          </CardTitle>
          <CardDescription className="text-xs text-slate-600">
            Assign ownership, set a due date, and add task details
          </CardDescription>
        </div>
      </CardHeader>

      <div className="mx-7 h-px bg-slate-200/60" />

      <CardContent className="p-7 pt-5">
        <Form {...createTaskForm}>
          <form onSubmit={createTaskForm.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              disabled={isPending}
              control={createTaskForm.control}
              name="name"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Task Name
                  </FormLabel>

                  <FormControl>
                    <div className="relative">
                      <CheckSquare className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                      <Input
                        {...field}
                        type="text"
                        placeholder="e.g. Design onboarding flow"
                        className="h-10 rounded-xl border-white/80 bg-white/55 pl-10 pr-4 text-sm text-slate-900 shadow-sm backdrop-blur-sm transition-all placeholder:text-slate-400 hover:border-white hover:bg-white/75 focus:bg-white/90 focus-visible:border-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/10"
                      />
                    </div>
                  </FormControl>

                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                disabled={isPending}
                control={createTaskForm.control}
                name="dueDate"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Due Date
                    </FormLabel>

                    <FormControl>
                      <DatePicker {...field} disabled={isPending} placeholder="Select due date" />
                    </FormControl>

                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <FormField
                disabled={isPending}
                control={createTaskForm.control}
                name="status"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Status
                    </FormLabel>

                    <Select disabled={isPending} defaultValue={field.value} value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="h-10 rounded-xl border-white/80 bg-white/55 px-3.5 text-sm shadow-sm backdrop-blur-sm transition-all hover:border-white hover:bg-white/80 focus:ring-2 focus:ring-blue-600/15">
                          {field.value ? (
                            <SelectValue placeholder="Select status" />
                          ) : (
                            <span className="text-slate-400">Select status</span>
                          )}
                        </SelectTrigger>
                      </FormControl>

                      <FormMessage className="text-xs" />

                      <SelectContent className="rounded-xl border-white/80 bg-white/90 shadow-xl backdrop-blur-xl">
                        <SelectItem value={TaskStatus.BACKLOG} className="cursor-pointer rounded-lg">
                          <span className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-pink-500" />
                            Backlog
                          </span>
                        </SelectItem>
                        <SelectItem value={TaskStatus.TODO} className="cursor-pointer rounded-lg">
                          <span className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-red-500" />
                            Todo
                          </span>
                        </SelectItem>
                        <SelectItem value={TaskStatus.IN_PROGRESS} className="cursor-pointer rounded-lg">
                          <span className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-amber-500" />
                            In Progress
                          </span>
                        </SelectItem>
                        <SelectItem value={TaskStatus.IN_REVIEW} className="cursor-pointer rounded-lg">
                          <span className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-blue-500" />
                            In Review
                          </span>
                        </SelectItem>
                        <SelectItem value={TaskStatus.DONE} className="cursor-pointer rounded-lg">
                          <span className="flex items-center gap-2">
                            <span className="size-2 rounded-full bg-emerald-500" />
                            Done
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                disabled={isPending}
                control={createTaskForm.control}
                name="assigneeId"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Assignee
                    </FormLabel>

                    <Select disabled={isPending} defaultValue={field.value} value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="h-10 rounded-xl border-white/80 bg-white/55 px-3.5 text-sm shadow-sm backdrop-blur-sm transition-all hover:border-white hover:bg-white/80 focus:ring-2 focus:ring-blue-600/15">
                          {field.value ? (
                            <SelectValue placeholder="Select assignee" />
                          ) : (
                            <span className="text-slate-400">Select assignee</span>
                          )}
                        </SelectTrigger>
                      </FormControl>

                      <FormMessage className="text-xs" />

                      <SelectContent className="rounded-xl border-white/80 bg-white/90 shadow-xl backdrop-blur-xl">
                        {memberOptions.map((member) => (
                          <SelectItem key={member.id} value={member.id} className="cursor-pointer rounded-lg">
                            <div className="flex items-center gap-x-2">
                              <MemberAvatar className="size-5" name={member.name} />
                              <span className="truncate">{member.name}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />

              <FormField
                disabled={isPending}
                control={createTaskForm.control}
                name="projectId"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Project
                    </FormLabel>

                    <Select disabled={isPending} defaultValue={field.value} value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="h-10 rounded-xl border-white/80 bg-white/55 px-3.5 text-sm shadow-sm backdrop-blur-sm transition-all hover:border-white hover:bg-white/80 focus:ring-2 focus:ring-blue-600/15">
                          {field.value ? (
                            <SelectValue placeholder="Select project" />
                          ) : (
                            <span className="text-slate-400">Select project</span>
                          )}
                        </SelectTrigger>
                      </FormControl>

                      <FormMessage className="text-xs" />

                      <SelectContent className="rounded-xl border-white/80 bg-white/90 shadow-xl backdrop-blur-xl">
                        {projectOptions.map((project) => (
                          <SelectItem key={project.id} value={project.id} className="cursor-pointer rounded-lg">
                            <div className="flex items-center gap-x-2">
                              <ProjectAvatar className="size-5 rounded" name={project.name} image={project.imageUrl} />
                              <span className="truncate">{project.name}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>

            <FormField
              disabled={isPending}
              control={createTaskForm.control}
              name="description"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Task Details / Description{' '}
                    <span className="font-normal normal-case text-slate-400">(optional)</span>
                  </FormLabel>

                  <FormControl>
                    <Textarea
                      {...field}
                      rows={3}
                      placeholder="Add context, acceptance criteria, or notes for this task..."
                      className="resize-none rounded-xl border-white/80 bg-white/55 px-3.5 py-2.5 text-sm text-slate-900 shadow-sm backdrop-blur-sm transition-all placeholder:text-slate-400 hover:border-white hover:bg-white/75 focus:bg-white/90 focus-visible:border-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/10"
                    />
                  </FormControl>

                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-end gap-2.5 border-t border-slate-200/60 pt-4">
              <Button
                disabled={isPending}
                type="button"
                variant="secondary"
                onClick={onCancel}
                className={cn(
                  'h-10 rounded-xl border-white/80 bg-white/60 px-5 text-xs font-semibold text-slate-700 shadow-sm hover:border-white hover:bg-white/90',
                  !onCancel && 'hidden',
                )}
              >
                Cancel
              </Button>

              <Button
                disabled={isPending}
                type="submit"
                className="group h-10 rounded-xl border-none bg-gradient-to-r from-[#185FA5] to-blue-600 px-5 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:from-blue-700 hover:to-blue-600"
              >
                {isPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    Create Task
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
