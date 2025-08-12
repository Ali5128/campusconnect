
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { Lock, Mail, Building, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useRole } from '@/hooks/use-role';

const formSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters.' }),
  instituteCode: z.string().optional(),
  teacherCode: z.string().optional(),
});


export function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const role = useRole();

    const refinedSchema = formSchema.refine(data => {
        if (role !== 'admin') {
            return !!data.instituteCode && data.instituteCode.length > 0;
        }
        return true;
    }, {
        message: 'Institute code is required.',
        path: ['instituteCode'],
    }).refine(data => {
        if (role === 'teacher') {
            return !!data.teacherCode && data.teacherCode.length > 0;
        }
        return true;
    }, {
        message: 'Teacher code is required.',
        path: ['teacherCode'],
    });


  const form = useForm<z.infer<typeof refinedSchema>>({
    resolver: zodResolver(refinedSchema),
    defaultValues: {
      email: '',
      password: '',
      instituteCode: '',
      teacherCode: '',
    },
  });

  function onSubmit(values: z.infer<typeof refinedSchema>) {
    // Simulate Firebase authentication
    // In a real app, you would call Firebase here.
    toast({
      title: 'Login Successful',
      description: `Welcome! Redirecting to your dashboard...`,
    });

    if (!role) {
      toast({
        title: 'Error',
        description: 'Role not found. Please go back and select your role.',
        variant: 'destructive',
      });
      return;
    }

    try {
      localStorage.setItem('userEmail', values.email);
    } catch (error) {
      console.error('Failed to access localStorage:', error);
      toast({
        title: 'Error',
        description: 'Could not save user session. Please enable cookies/localStorage.',
        variant: 'destructive',
      });
      return;
    }

    // Redirect to the role-based dashboard
    router.push(`/${role}`);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <FormControl>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    className="pl-10"
                    {...field}
                  />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <FormControl>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className="pl-10"
                    {...field}
                  />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        {role === 'teacher' && (
             <FormField
                control={form.control}
                name="teacherCode"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Teacher Code</FormLabel>
                     <div className="relative">
                        <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <FormControl>
                        <Input
                            placeholder="Enter the code provided by your admin"
                            className="pl-10"
                            {...field}
                        />
                        </FormControl>
                    </div>
                    <FormMessage />
                    </FormItem>
                )}
                />
        )}
        {role !== 'admin' && (
          <FormField
            control={form.control}
            name="instituteCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Institute Code</FormLabel>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <FormControl>
                    <Input
                      placeholder="Enter your institute's code"
                      className="pl-10"
                      {...field}
                    />
                  </FormControl>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <Button type="submit" className="w-full font-semibold">
          Login
        </Button>
      </form>
    </Form>
  );
}
