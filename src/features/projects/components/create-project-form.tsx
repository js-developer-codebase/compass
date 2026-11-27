'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, FolderKanban, ImageIcon, Loader2, Trash2, Upload } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useCreateProject } from '@/features/projects/api/use-create-project';
import { createProjectSchema } from '@/features/projects/schema';
import { useWorkspaceId } from '@/features/workspaces/hooks/use-workspace-id';
import { cn } from '@/lib/utils';

interface CreateProjectFormProps {
  onCancel?: () => void;
}

export const CreateProjectForm = ({ onCancel }: CreateProjectFormProps) => {
  const router = useRouter();
  const workspaceId = useWorkspaceId();
  const inputRef = useRef<HTMLInputElement>(null);

  const { mutate: createProject, isPending } = useCreateProject();

  const createProjectForm = useForm<z.infer<typeof createProjectSchema>>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      name: '',
      image: undefined,
      workspaceId,
    },
  });

  const onSubmit = (values: z.infer<typeof createProjectSchema>) => {
    const finalValues = {
      ...values,
      workspaceId,
      image: values.image instanceof File ? values.image : '',
    };

    createProject(
      {
        form: finalValues,
      },
      {
        onSuccess: ({ data }) => {
          createProjectForm.reset();

          router.push(`/workspaces/${workspaceId}/projects/${data.$id}`);
        },
      },
    );
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const MAX_FILE_SIZE = 1 * 1024 * 1024; // 1 MB in bytes;
    const file = e.target.files?.[0];

    if (file) {
      const validImageTypes = ['image/png', 'image/jpg', 'image/jpeg'];

      if (!validImageTypes.includes(file.type)) return toast.error('File is not a valid image.');
      if (file.size > MAX_FILE_SIZE) return toast.error('Image size cannot exceed 1 MB.');

      createProjectForm.setValue('image', file);
    }
  };

  return (
    <Card
      className={cn(
        'size-full overflow-hidden rounded-2xl',
        onCancel
          ? 'border-none bg-transparent shadow-none backdrop-blur-none'
          : 'border border-white/80 bg-white/30 shadow-[0_8px_32px_0_rgba(15,23,42,0.08)] backdrop-blur-md',
      )}
    >
      <div className="h-1.5 w-full bg-gradient-to-r from-[#185FA5] via-blue-500 to-[#D85A30]" />

      <CardHeader className="flex flex-row items-center gap-3.5 px-7 pb-5 pt-6">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-600 ring-1 ring-white/80">
          <FolderKanban className="size-5" />
        </div>
        <div className="space-y-0.5 pr-6">
          <CardTitle className="text-xl font-bold tracking-tight text-slate-900">
            Create a new project
          </CardTitle>
          <CardDescription className="text-xs text-slate-600">
            Organize tasks, Kanban boards, and milestones under one initiative
          </CardDescription>
        </div>
      </CardHeader>

      <div className="mx-7 h-px bg-slate-200/60" />

      <CardContent className="p-7 pt-6">
        <Form {...createProjectForm}>
          <form onSubmit={createProjectForm.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              disabled={isPending}
              control={createProjectForm.control}
              name="name"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Project Name
                  </FormLabel>

                  <FormControl>
                    <div className="relative">
                      <FolderKanban className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                      <Input
                        {...field}
                        type="text"
                        placeholder="e.g. Q4 Mobile App Launch"
                        className="h-11 rounded-xl border-white/80 bg-white/55 pl-10 pr-4 text-sm text-slate-900 shadow-sm backdrop-blur-sm transition-all placeholder:text-slate-400 hover:border-white hover:bg-white/70 focus:bg-white/90 focus-visible:border-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/10"
                      />
                    </div>
                  </FormControl>

                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              disabled={isPending}
              control={createProjectForm.control}
              name="image"
              render={({ field }) => (
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Project Icon <span className="font-normal normal-case text-slate-400">(optional)</span>
                  </p>
                  <div className="flex items-center gap-4 rounded-xl border border-dashed border-slate-300/80 bg-white/40 p-3.5 backdrop-blur-sm">
                    {field.value ? (
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-white/80 shadow-sm">
                        <Image
                          src={field.value instanceof File ? URL.createObjectURL(field.value) : field.value}
                          alt="Project Logo"
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <Avatar className="size-16 shrink-0 rounded-xl border border-white/80 bg-white/60 shadow-sm">
                        <AvatarFallback className="rounded-xl bg-transparent">
                          <ImageIcon className="size-7 text-slate-400" />
                        </AvatarFallback>
                      </Avatar>
                    )}

                    <div className="flex flex-1 flex-col justify-center">
                      <p className="text-xs font-medium text-slate-700">Upload a project icon</p>
                      <p className="text-[11px] text-slate-500">JPG, PNG, or JPEG • Max 1 MB</p>

                      <input
                        type="file"
                        className="hidden"
                        onChange={handleImageChange}
                        accept=".jpg, .png, .jpeg"
                        ref={inputRef}
                        disabled={isPending}
                      />

                      <div className="mt-2.5 flex items-center gap-2">
                        {field.value ? (
                          <Button
                            type="button"
                            disabled={isPending}
                            variant="destructive"
                            size="xs"
                            className="h-7 rounded-lg px-2.5 text-xs"
                            onClick={() => {
                              field.onChange(null);

                              if (inputRef.current) inputRef.current.value = '';
                            }}
                          >
                            <Trash2 className="mr-1 size-3" />
                            Remove
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            disabled={isPending}
                            variant="secondary"
                            size="xs"
                            className="h-7 rounded-lg border-white/80 bg-white/75 px-3 text-xs font-semibold text-[#185FA5] shadow-sm hover:bg-white"
                            onClick={() => inputRef.current?.click()}
                          >
                            <Upload className="mr-1.5 size-3" />
                            Choose Image
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            />

            <div className="flex items-center justify-end gap-2.5 border-t border-slate-200/60 pt-5">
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
                    Create Project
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
