'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, User } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useRegister } from '@/features/auth/api/use-register';
import { signUpFormSchema } from '@/features/auth/schema';

export const SignUpCard = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { mutate: register, isPending } = useRegister();

  const signUpForm = useForm<z.infer<typeof signUpFormSchema>>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const onSubmit = (values: z.infer<typeof signUpFormSchema>) => {
    register(
      {
        json: values,
      },
      {
        onSuccess: () => {
          signUpForm.reset();
        },
        onError: () => {
          signUpForm.resetField('password');
        },
      },
    );
  };

  return (
    <Card className="w-full max-w-[420px] overflow-hidden rounded-2xl border border-white/75 bg-white/35 shadow-[0_8px_32px_0_rgba(15,23,42,0.08)] ring-1 ring-slate-900/[0.04] backdrop-blur-md">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#185FA5] via-blue-500 to-[#D85A30]" />

      <CardHeader className="space-y-1 px-7 pb-4 pt-5 text-center">
        <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">
          Create your account
        </CardTitle>
        <CardDescription className="text-sm text-slate-600">
          Start planning, tracking, and shipping with Compass
        </CardDescription>
      </CardHeader>

      <CardContent className="px-7 pb-5">
        <Form {...signUpForm}>
          <form onSubmit={signUpForm.handleSubmit(onSubmit)} className="space-y-3.5">
            <FormField
              disabled={isPending}
              name="name"
              control={signUpForm.control}
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                      <Input
                        {...field}
                        type="text"
                        autoComplete="name"
                        placeholder="Alex Morgan"
                        className="h-10 rounded-xl border-white/80 bg-white/45 pl-10 pr-4 text-sm text-slate-900 shadow-sm backdrop-blur-sm transition-all placeholder:text-slate-400 hover:border-white hover:bg-white/60 focus:bg-white/80 focus-visible:border-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/10"
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              disabled={isPending}
              name="email"
              control={signUpForm.control}
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Email Address
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                      <Input
                        {...field}
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        className="h-10 rounded-xl border-white/80 bg-white/45 pl-10 pr-4 text-sm text-slate-900 shadow-sm backdrop-blur-sm transition-all placeholder:text-slate-400 hover:border-white hover:bg-white/60 focus:bg-white/80 focus-visible:border-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/10"
                      />
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              disabled={isPending}
              name="password"
              control={signUpForm.control}
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Password
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                      <Input
                        {...field}
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        placeholder="Minimum 8 characters"
                        className="h-10 rounded-xl border-white/80 bg-white/45 pl-10 pr-10 text-sm text-slate-900 shadow-sm backdrop-blur-sm transition-all placeholder:text-slate-400 hover:border-white hover:bg-white/60 focus:bg-white/80 focus-visible:border-blue-600 focus-visible:ring-4 focus-visible:ring-blue-600/10"
                      />
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition-colors hover:text-slate-700 focus:outline-none"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <div className="pt-1">
              <Button
                type="submit"
                disabled={isPending}
                size="lg"
                className="group h-10 w-full rounded-xl border-none bg-gradient-to-r from-[#185FA5] to-blue-600 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:from-blue-700 hover:to-blue-600 hover:shadow-lg hover:shadow-blue-600/25"
              >
                {isPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>

        <p className="mt-3.5 text-center text-xs leading-relaxed text-slate-500">
          By creating an account, you agree to our{' '}
          <Link href="#" className="font-medium text-slate-700 underline-offset-2 hover:text-slate-900 hover:underline">
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link href="#" className="font-medium text-slate-700 underline-offset-2 hover:text-slate-900 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </CardContent>

      <CardFooter className="flex items-center justify-center border-t border-white/60 bg-white/25 px-7 py-3.5">
        <p className="text-sm text-slate-700">
          Already have an account?{' '}
          <Link
            href="/sign-in"
            className="font-semibold text-[#185FA5] transition-colors hover:text-blue-700 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};
