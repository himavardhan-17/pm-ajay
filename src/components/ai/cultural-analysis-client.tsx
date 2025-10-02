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
import type { AnalyzeCulturalImpactInput, AnalyzeCulturalImpactOutput } from "@/ai/flows/analyze-cultural-impact";
import { getCulturalImpactAnalysis } from "@/lib/actions/ai";
import { Loader2, Zap, Palette, AlertTriangle, BadgeCheck, Shield, Sparkles, Wand2 } from "lucide-react";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import { Progress } from "../ui/progress";

const formSchema = z.object({
  projectDescription: z.string().min(50, { message: "Please provide a detailed project description, including location." }),
  projectType: z.string().min(3, { message: "Project type is required." }),
  localCommunityInfo: z.string().min(20, { message: "Please provide some information about the local community." }),
});

type FormValues = z.infer<typeof formSchema>;

export function CulturalAnalysisClient() {
  const [analysis, setAnalysis] = useState<AnalyzeCulturalImpactOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectDescription: "",
      projectType: "",
      localCommunityInfo: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setAnalysis(null);

    try {
      const result = await getCulturalImpactAnalysis(data);
      setAnalysis(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "There was an error generating the cultural analysis. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskBadge = (riskLevel: 'Low' | 'Medium' | 'High' | 'Positive') => {
    switch (riskLevel) {
      case 'High':
        return <Badge variant="destructive" className="gap-1"><AlertTriangle className="w-3 h-3" /> High Risk</Badge>;
      case 'Medium':
        return <Badge variant="secondary" className="bg-yellow-500/80 text-white gap-1"><AlertTriangle className="w-3 h-3" /> Medium Risk</Badge>;
      case 'Low':
        return <Badge variant="secondary" className="gap-1"><Shield className="w-3 h-3"/> Low Risk</Badge>;
      case 'Positive':
        return <Badge className="bg-green-600/90 text-white gap-1"><BadgeCheck className="w-3 h-3"/> Positive</Badge>;
      default:
        return <Badge variant="outline">{riskLevel}</Badge>;
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-6 h-6 text-primary" />
                <span>Cultural Impact Advisor</span>
              </CardTitle>
              <CardDescription>
                Analyze projects for potential impacts on local culture, heritage, and traditions.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="projectType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Type</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Highway Construction, New School, Industrial Zone" {...field} />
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
                    <FormLabel>Detailed Project Description & Location</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Paste the full project scope, including specific geographical boundaries, villages affected, and construction plans..." {...field} rows={6} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="localCommunityInfo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Local Community Information</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe known traditions, important festivals, sacred sites (temples, groves), local artisan groups, and community gathering spots..." {...field} rows={5} />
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
                    <Wand2 className="mr-2 h-4 w-4" />
                    Analyze Cultural Impact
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
          <CardDescription>The cultural resonance analysis will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
          {isLoading && (
            <div className="text-center text-muted-foreground">
              <Loader2 className="mx-auto h-8 w-8 animate-spin" />
              <p className="mt-2">Generating analysis...</p>
            </div>
          )}
          {!isLoading && !analysis && (
            <div className="text-center text-muted-foreground p-4">
                <Palette className="mx-auto h-12 w-12 text-gray-300" />
              <p className="mt-4">The AI advisor is ready to analyze your project's cultural impact.</p>
            </div>
          )}
          {analysis && (
            <div className="space-y-6 w-full text-sm">
                <div className="p-4 bg-muted/50 rounded-lg text-center">
                    <h3 className="font-semibold text-base mb-2">Overall Cultural Resonance Score</h3>
                    <div className="flex items-center gap-4 justify-center">
                        <span className="text-3xl font-bold text-primary">{analysis.overallCulturalResonanceScore.toFixed(1)}/10</span>
                    </div>
                     <Progress value={analysis.overallCulturalResonanceScore * 10} className="h-2 mt-2" />
                    <p className="text-xs text-muted-foreground mt-1">A score of 10 indicates perfect harmony with local culture.</p>
                </div>

                 <div className="space-y-4">
                    <h3 className="font-semibold text-base mb-2">Impact Assessments</h3>
                    {analysis.impactAssessments.map((item, index) => (
                        <div key={index} className="p-3 border rounded-lg">
                            <div className="flex justify-between items-start">
                                <h4 className="font-semibold text-primary">{item.areaOfImpact}</h4>
                                {getRiskBadge(item.riskLevel)}
                            </div>
                            <p className="text-muted-foreground mt-2 text-xs">
                                <strong className="text-foreground">Potential Impact: </strong> 
                                {item.potentialImpact}
                            </p>
                            <Separator className="my-2" />
                            <p className="text-muted-foreground text-xs">
                                <strong className="text-foreground">Suggestion: </strong>
                                {item.mitigationSuggestion}
                            </p>
                        </div>
                    ))}
                </div>
                
                <div>
                    <h3 className="font-semibold text-base mb-2">Executive Summary</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">{analysis.executiveSummary}</p>
                </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
