'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Lightbulb } from 'lucide-react';

import {
  suggestOptimizations,
  type SuggestOptimizationsOutput,
} from '@/ai/flows/suggest-optimizations';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  systemUsageData: z
    .string()
    .min(10, { message: 'Please provide more detailed usage data.' }),
  userFeedback: z
    .string()
    .min(10, { message: 'Please provide more detailed user feedback.' }),
});

export function SuggestionTool() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestOptimizationsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      systemUsageData: '',
      userFeedback: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const res = await suggestOptimizations(values);
      setResult(res);
    } catch (error) {
      console.error(error);
      toast({
        title: 'An error occurred',
        description:
          'Failed to get suggestions. Please check the console for more details.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Input Data</CardTitle>
              <CardDescription>
                Provide the necessary data for the AI to analyze.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="systemUsageData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>System Usage Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Admin login frequency increased by 20%. Student content uploads are high on weekends.'"
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="userFeedback"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>User Feedback</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Teachers find the reporting tool slow. Parents want a mobile app.'"
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={loading}>
                {loading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {loading ? 'Analyzing...' : 'Get Suggestions'}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>AI Suggestions</CardTitle>
          <CardDescription>
            Optimizations suggested by the AI will appear here.
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[200px]">
          {loading && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin mb-4" />
              <p>Analyzing data and generating suggestions...</p>
            </div>
          )}
          {result && (
            <div className="space-y-4">
               <div className="flex items-start gap-4">
                <Lightbulb className="h-6 w-6 text-yellow-400 mt-1" />
                <p className="text-sm whitespace-pre-wrap">{result.suggestedOptimizations}</p>
              </div>
            </div>
          )}
          {!loading && !result && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
               <p>Results will be shown here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
