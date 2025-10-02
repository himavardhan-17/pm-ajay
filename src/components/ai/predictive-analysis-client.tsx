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
import type { PredictProjectDelaysInput, PredictProjectDelaysOutput } from "@/ai/flows/predict-project-delays";
import { getDelayPrediction } from "@/lib/actions/ai";
import { BrainCircuit, Loader2, Zap } from "lucide-react";
import { Badge } from "../ui/badge";

const formSchema = z.object({
  historicalData: z.string().min(20, { message: "Please provide more detailed historical data." }),
  externalFactors: z.string().min(20, { message: "Please describe external factors in more detail." }),
  currentProjectStatus: z.string().min(20, { message: "Please provide a more detailed project status." }),
});

export function PredictiveAnalysisClient() {
  const [prediction, setPrediction] = useState<PredictProjectDelaysOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      historicalData: "",
      externalFactors: "",
      currentProjectStatus: "",
    },
  });

  const onSubmit: SubmitHandler<PredictProjectDelaysInput> = async (data) => {
    setIsLoading(true);
    setPrediction(null);
    try {
      const result = await getDelayPrediction(data);
      setPrediction(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: "There was an error generating the prediction. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getConfidenceBadgeVariant = (level: string) => {
    switch (level) {
        case 'HIGH': return 'default';
        case 'MEDIUM': return 'secondary';
        case 'LOW': return 'destructive';
        default: return 'outline';
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-6 h-6 text-primary" />
                <span>Predict Project Delays</span>
              </CardTitle>
              <CardDescription>
                Use AI to analyze project data and predict potential delays, identifying key risk factors.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="historicalData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Historical Data</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Similar projects were delayed by 2 months due to monsoon season..." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="externalFactors"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>External Factors</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Upcoming elections may impact labor availability. Global supply chain issues for steel." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currentProjectStatus"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Project Status</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., 20% complete, foundation work finished. Encountering unexpected soil issues." {...field} rows={4} />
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
                    Predict Delay
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>AI Prediction Result</CardTitle>
          <CardDescription>The analysis results will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
          {isLoading && (
            <div className="text-center text-muted-foreground">
              <Loader2 className="mx-auto h-8 w-8 animate-spin" />
              <p className="mt-2">Generating prediction...</p>
            </div>
          )}
          {!isLoading && !prediction && (
            <div className="text-center text-muted-foreground">
              <p>Your prediction results will be displayed here once generated.</p>
            </div>
          )}
          {prediction && (
            <div className="space-y-4 w-full">
                <div>
                    <h3 className="font-semibold text-lg">Predicted Delay</h3>
                    <p className="text-primary text-xl font-bold">{prediction.predictedDelay}</p>
                </div>
                <div>
                    <h3 className="font-semibold">Confidence Level</h3>
                    <Badge variant={getConfidenceBadgeVariant(prediction.confidenceLevel)}>{prediction.confidenceLevel}</Badge>
                </div>
                <div>
                    <h3 className="font-semibold">Key Risk Factors</h3>
                    <p className="text-sm text-muted-foreground">{prediction.riskFactors}</p>
                </div>
                 <div>
                    <h3 className="font-semibold">Recommendations</h3>
                    <p className="text-sm text-muted-foreground">{prediction.recommendations}</p>
                </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
