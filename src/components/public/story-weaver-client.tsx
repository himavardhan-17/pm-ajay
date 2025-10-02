"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import type { GenerateProjectStoryInput, GenerateProjectStoryOutput } from "@/ai/flows/story-weaver-flow";
import { getProjectStory } from "@/lib/actions/ai";
import { Loader2, Zap, Sparkles, Wand2 } from "lucide-react";
import Image from "next/image";

const formSchema = z.object({
  projectName: z.string().min(5, { message: "Project name must be at least 5 characters." }),
  projectStatus: z.string().min(3, { message: "Project status is required." }),
  projectDescription: z.string().min(20, { message: "Please provide a more detailed description." }),
  communityImpact: z.string().min(10, { message: "Community impact is required." }),
});

type FormValues = z.infer<typeof formSchema>;

export function StoryWeaverClient() {
  const [story, setStory] = useState<GenerateProjectStoryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectName: "",
      projectStatus: "",
      projectDescription: "",
      communityImpact: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setStory(null);

    try {
      const result = await getProjectStory(data);
      setStory(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Story Generation Failed",
        description: "There was an error generating the project story. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wand2 className="w-6 h-6 text-primary" />
                <span>AI Story Weaver</span>
              </CardTitle>
              <CardDescription>
                Transform raw project data into an engaging story for the public.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="projectName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Rural Electrification Drive" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="projectStatus"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Status</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 75% Complete" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="projectDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Factual Project Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="A project to provide electricity to 50 remote villages..." {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="communityImpact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Direct Community Impact</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., It will allow children to study at night." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Weaving Story...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Generate Story
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Generated Story</CardTitle>
          <CardDescription>Your multimedia project story will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
          {isLoading && (
            <div className="text-center text-muted-foreground p-8">
              <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 text-lg">Our AI is crafting your story...</p>
              <p className="text-sm">This may take a moment.</p>
            </div>
          )}
          {!isLoading && !story && (
            <div className="text-center text-muted-foreground p-8">
              <Sparkles className="mx-auto h-16 w-16 text-gray-300 dark:text-gray-700" />
              <p className="mt-4 max-w-md mx-auto">The Story Weaver is ready to bring your project's impact to life.</p>
            </div>
          )}
          {story && (
            <div className="space-y-4 w-full">
                <CardTitle className="text-xl">{story.storyTitle}</CardTitle>
                <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image src={story.image} alt={story.storyTitle} fill className="object-cover" />
                </div>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{story.narrative}</p>
                <audio controls className="w-full">
                    <source src={story.audio} type="audio/wav" />
                    Your browser does not support the audio element.
                </audio>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
