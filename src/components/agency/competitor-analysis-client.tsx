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
import type { AnalyzeTenderCompetitorsInput, AnalyzeTenderCompetitorsOutput } from "@/ai/flows/analyze-tender-competitors";
import { getCompetitorAnalysis } from "@/lib/actions/ai";
import { Loader2, Zap, BrainCircuit, Users } from "lucide-react";
import { Separator } from "../ui/separator";

const formSchema = z.object({
  tenderDescription: z.string().min(50, { message: "Please provide a more detailed tender description." }),
  agencySkills: z.string().min(10, { message: "Please list at least one core skill." }),
});

type FormValues = z.infer<typeof formSchema>;

export function CompetitorAnalysisClient() {
  const [analysis, setAnalysis] = useState<AnalyzeTenderCompetitorsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      tenderDescription: "",
      agencySkills: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setAnalysis(null);

    const apiInput: AnalyzeTenderCompetitorsInput = {
      tenderDescription: data.tenderDescription,
      agencySkills: data.agencySkills.split(',').map(s => s.trim()),
    };

    try {
      const result = await getCompetitorAnalysis(apiInput);
      setAnalysis(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "There was an error generating the competitor analysis. Please try again.",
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
                <BrainCircuit className="w-6 h-6 text-primary" />
                <span>Tender Competitor Analysis</span>
              </CardTitle>
              <CardDescription>
                Provide tender details and your agency's skills to get AI-powered competitor insights.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="tenderDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tender Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Paste the full tender description here, including scope, location, and key requirements..." {...field} rows={8} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="agencySkills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Agency's Core Skills (comma-separated)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Low-cost housing, bridge construction, electrical engineering" {...field} />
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
                    Analyze Competitors
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>AI Analysis Result</CardTitle>
          <CardDescription>The competitive landscape analysis will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
          {isLoading && (
            <div className="text-center text-muted-foreground">
              <Loader2 className="mx-auto h-8 w-8 animate-spin" />
              <p className="mt-2">Generating analysis...</p>
            </div>
          )}
          {!isLoading && !analysis && (
            <div className="text-center text-muted-foreground">
              <p>Your competitor analysis will be displayed here once generated.</p>
            </div>
          )}
          {analysis && (
            <div className="space-y-6 w-full text-sm">
                <div>
                    <h3 className="font-semibold text-base mb-3 flex items-center gap-2"><Users className="w-5 h-5" /> Potential Competitors</h3>
                    <div className="space-y-4">
                        {analysis.potentialCompetitors.map((competitor, index) => (
                            <div key={index} className="p-3 bg-muted rounded-md border">
                                <h4 className="font-semibold text-primary">{competitor.name}</h4>
                                <p className="text-xs mt-2"><strong className="text-green-600">Strength:</strong> {competitor.strength}</p>
                                <p className="text-xs mt-1"><strong className="text-red-600">Weakness:</strong> {competitor.weakness}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <Separator />
                <div>
                    <h3 className="font-semibold text-base mb-2">Recommended Bidding Strategy</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">{analysis.biddingStrategy}</p>
                </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
