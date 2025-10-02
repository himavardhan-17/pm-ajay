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
import type { ForecastEconomicSynergyInput, ForecastEconomicSynergyOutput } from "@/ai/flows/forecast-economic-synergy";
import { getEconomicSynergyForecast } from "@/lib/actions/ai";
import { Loader2, Lightbulb, Zap, BarChart, Map, Handshake, Briefcase, TrendingUp } from "lucide-react";
import { Separator } from "../ui/separator";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";

const formSchema = z.object({
  focusAreas: z.string().min(3, { message: "Please enter at least one focus area." }),
  regionAData: z.string().min(50, { message: "Please provide more detailed data for Region A." }),
  regionBData: z.string().min(50, { message: "Please provide more detailed data for Region B." }),
});

type FormValues = z.infer<typeof formSchema>;

export function EconomicSynergyClient() {
  const [forecast, setForecast] = useState<ForecastEconomicSynergyOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      focusAreas: "Manufacturing, Agriculture, IT Services",
      regionAData: "Uttar Pradesh:\n- High population of semi-skilled labor.\n- Strong agricultural base (sugarcane, wheat).\n- PM-AJAY projects focused on vocational training for electronics assembly.\n- Developing highway network.",
      regionBData: "Gujarat:\n- Major port infrastructure (Mundra, Kandla).\n- Strong manufacturing and petrochemical sector.\n- High industrial power availability.\n- PM-AJAY projects focused on logistics and supply chain management skills.",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setForecast(null);

    const apiInput: ForecastEconomicSynergyInput = {
        focusAreas: data.focusAreas.split(',').map(s => s.trim()),
        regionAData: data.regionAData,
        regionBData: data.regionBData,
    };

    try {
      const result = await getEconomicSynergyForecast(apiInput);
      setForecast(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Forecast Failed",
        description: "There was an error generating the economic forecast. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card className="md:col-span-2">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Lightbulb className="w-8 h-8 text-primary" />
                <span>AI National Economic Synergy & Growth Forecaster</span>
              </CardTitle>
              <CardDescription>
                Input regional data to identify and forecast high-potential economic growth corridors and synergistic opportunities between states.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                        <FormField
                            control={form.control}
                            name="focusAreas"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Focus Areas (comma-separated)</FormLabel>
                                <FormControl>
                                <Input placeholder="e.g., Manufacturing, Agriculture, IT Services" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                    </div>
                </div>
                 <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="regionAData"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Region A Data</FormLabel>
                            <FormControl>
                            <Textarea placeholder="Enter socio-economic and project data for the first region..." {...field} rows={10} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="regionBData"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Region B Data</FormLabel>
                            <FormControl>
                            <Textarea placeholder="Enter socio-economic and project data for the second region..." {...field} rows={10} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                 </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} size="lg">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Forecasting Synergy...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Generate Forecast
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <div className="md:col-span-2">
        <Card className="flex flex-col min-h-[600px]">
            <CardHeader>
            <CardTitle>AI Strategic Forecast</CardTitle>
            <CardDescription>Actionable insights on inter-state economic synergy will appear here.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
            {isLoading && (
                <div className="text-center text-muted-foreground p-8">
                    <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
                    <p className="mt-4 text-lg">Analyzing multi-dimensional data...</p>
                    <p className="text-sm">This may take a moment.</p>
                </div>
            )}
            {!isLoading && !forecast && (
                <div className="text-center text-muted-foreground p-8">
                    <Lightbulb className="mx-auto h-16 w-16 text-gray-300 dark:text-gray-700" />
                    <p className="mt-4 max-w-md mx-auto">The AI Forecaster is ready to identify untapped economic potential across the nation.</p>
                </div>
            )}
            {forecast && (
                <div className="space-y-8 w-full">
                    <div>
                        <h3 className="text-xl font-semibold mb-3">Strategic Summary</h3>
                        <p className="text-muted-foreground">{forecast.strategicSummary}</p>
                    </div>

                    <Separator />

                    <div>
                        <h3 className="text-xl font-semibold mb-4">Identified Synergy Opportunities</h3>
                        <div className="space-y-6">
                            {forecast.opportunities.map((op, index) => (
                                <Card key={index} className="bg-muted/40">
                                    <CardHeader>
                                        <CardTitle className="flex justify-between items-center">
                                            <span className="flex items-center gap-2"><Handshake className="w-6 h-6 text-primary"/>{op.title}</span>
                                            <div className="text-sm font-medium flex items-center gap-2">
                                                Confidence:
                                                <Progress value={op.confidenceScore * 100} className="w-24 h-2" />
                                                <span>{(op.confidenceScore * 100).toFixed(0)}%</span>
                                            </div>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-sm text-muted-foreground">{op.description}</p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <h4 className="font-semibold text-sm flex items-center gap-1.5 mb-2"><Briefcase className="w-4 h-4" /> Synergistic Industries</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {op.synergisticIndustries.map(ind => <Badge key={ind} variant="secondary">{ind}</Badge>)}
                                                </div>
                                            </div>
                                             <div>
                                                <h4 className="font-semibold text-sm flex items-center gap-1.5 mb-2"><TrendingUp className="w-4 h-4" /> Potential GDP Impact</h4>
                                                <p className="text-sm font-semibold text-primary">{op.potentialGdpImpact}</p>
                                            </div>
                                        </div>
                                         <div>
                                            <h4 className="font-semibold text-sm flex items-center gap-1.5 mb-2"><BarChart className="w-4 h-4" /> Required Initiatives</h4>
                                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                                {op.requiredInitiatives.map(req => <li key={req}>{req}</li>)}
                                            </ul>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
