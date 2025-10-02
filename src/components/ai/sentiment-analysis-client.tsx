"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import type { AnalyzePublicSentimentInput, AnalyzePublicSentimentOutput } from "@/ai/flows/analyze-public-sentiment";
import { getSentimentAnalysis } from "@/lib/actions/ai";
import { Loader2, Heart, Zap } from "lucide-react";

const formSchema = z.object({
  newsArticles: z.string().min(20, { message: "Please provide more content from news articles." }),
  socialMediaMentions: z.string().min(20, { message: "Please provide more examples of social media mentions." }),
  publicPerceptionData: z.string().min(20, { message: "Please provide more data on public perception." }),
});

export function SentimentAnalysisClient() {
  const [analysis, setAnalysis] = useState<AnalyzePublicSentimentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      newsArticles: "",
      socialMediaMentions: "",
      publicPerceptionData: "",
    },
  });

  const onSubmit: SubmitHandler<AnalyzePublicSentimentInput> = async (data) => {
    setIsLoading(true);
    setAnalysis(null);
    try {
      const result = await getSentimentAnalysis(data);
      setAnalysis(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "There was an error generating the sentiment analysis. Please try again.",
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
                <Heart className="w-6 h-6 text-primary" />
                <span>Analyze Public Sentiment</span>
              </CardTitle>
              <CardDescription>
                Input data from various sources to gauge public opinion and sentiment towards projects.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="newsArticles"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>News Articles</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Paste relevant snippets from news articles..." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="socialMediaMentions"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Social Media Mentions</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., 'The new highway is a game-changer!' - @user123 on Twitter..." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="publicPerceptionData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Public Perception Data</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Summarize survey results or public forum discussions..." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Analyze Sentiment
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>AI Sentiment Analysis</CardTitle>
          <CardDescription>The sentiment analysis results will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
          {isLoading && (
            <div className="text-center text-muted-foreground">
              <Loader2 className="mx-auto h-8 w-8 animate-spin" />
              <p className="mt-2">Analyzing sentiment...</p>
            </div>
          )}
          {!isLoading && !analysis && (
            <div className="text-center text-muted-foreground">
              <p>Your analysis will be displayed here once generated.</p>
            </div>
          )}
          {analysis && (
            <div className="space-y-4 w-full">
                <div>
                    <h3 className="font-semibold text-lg">Overall Sentiment</h3>
                    <p className="text-primary text-xl font-bold">{analysis.overallSentiment}</p>
                </div>
                <div>
                    <h3 className="font-semibold">Key Concerns</h3>
                    <p className="text-sm text-muted-foreground">{analysis.keyConcerns}</p>
                </div>
                 <div>
                    <h3 className="font-semibold">Positive Feedback</h3>
                    <p className="text-sm text-muted-foreground">{analysis.positiveFeedback}</p>
                </div>
                <div>
                    <h3 className="font-semibold">Suggested Actions</h3>
                    <p className="text-sm text-muted-foreground">{analysis.suggestedActions}</p>
                </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
