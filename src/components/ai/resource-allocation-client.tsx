"use client";

import { useState } from "react";
import { useForm, useFieldArray, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import type { OptimizeResourceAllocationInput, OptimizeResourceAllocationOutput } from "@/ai/flows/optimize-resource-allocation";
import { getResourceOptimization } from "@/lib/actions/ai";
import { Loader2, UsersRound, Zap, Trash2, PlusCircle } from "lucide-react";
import { Separator } from "../ui/separator";

const personnelSchema = z.object({
  name: z.string().min(1, "Name is required"),
  skillSets: z.string().min(1, "Skills are required"),
  location: z.string().min(1, "Location is required"),
  availability: z.string().min(1, "Availability is required"),
});

const formSchema = z.object({
  projectDescription: z.string().min(20, "Please provide a detailed project description."),
  availablePersonnel: z.array(personnelSchema),
});

type FormValues = Omit<OptimizeResourceAllocationInput, 'availablePersonnel' | 'availableMaterials' | 'availableEquipment'> & {
    availablePersonnel: { name: string; skillSets: string; location: string; availability: string }[];
};

export function ResourceAllocationClient() {
  const [optimization, setOptimization] = useState<OptimizeResourceAllocationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectDescription: "",
      availablePersonnel: [{ name: "", skillSets: "", location: "", availability: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "availablePersonnel",
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setOptimization(null);

    const apiInput: OptimizeResourceAllocationInput = {
        ...data,
        availablePersonnel: data.availablePersonnel.map(p => ({...p, skillSets: p.skillSets.split(',')})),
        availableMaterials: [], // Mock data, can be extended in form
        availableEquipment: [], // Mock data, can be extended in form
    };

    try {
      const result = await getResourceOptimization(apiInput);
      setOptimization(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Optimization Failed",
        description: "There was an error generating the resource plan. Please try again.",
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
                <UsersRound className="w-6 h-6 text-primary" />
                <span>Optimize Resource Allocation</span>
              </CardTitle>
              <CardDescription>
                Detail your project and available resources to get an optimized allocation plan from our AI.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="projectDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the project goals, tasks, and requirements..." {...field} rows={4} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div>
                <h3 className="text-lg font-medium mb-2">Available Personnel</h3>
                <div className="space-y-4">
                  {fields.map((field, index) => (
                    <div key={field.id} className="p-4 border rounded-lg space-y-2 relative">
                        <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name={`availablePersonnel.${index}.name`} render={({ field }) => (<FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} placeholder="e.g., Amit Kumar"/></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={form.control} name={`availablePersonnel.${index}.location`} render={({ field }) => (<FormItem><FormLabel>Location</FormLabel><FormControl><Input {...field} placeholder="e.g., Delhi"/></FormControl><FormMessage /></FormItem>)} />
                        </div>
                        <FormField control={form.control} name={`availablePersonnel.${index}.skillSets`} render={({ field }) => (<FormItem><FormLabel>Skill Sets (comma-separated)</FormLabel><FormControl><Input {...field} placeholder="e.g., Mason, Electrician"/></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name={`availablePersonnel.${index}.availability`} render={({ field }) => (<FormItem><FormLabel>Availability</FormLabel><FormControl><Input {...field} placeholder="e.g., Mon-Fri, 9-5"/></FormControl><FormMessage /></FormItem>)} />
                        {fields.length > 1 && <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => remove(index)}><Trash2 className="w-4 h-4 text-destructive" /></Button>}
                    </div>
                  ))}
                </div>
                 <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => append({ name: "", skillSets: "", location: "", availability: "" })}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Personnel
                </Button>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Optimizing...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    Optimize Resources
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>AI-Powered Allocation Plan</CardTitle>
          <CardDescription>The optimized resource plan will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
          {isLoading && (
            <div className="text-center text-muted-foreground">
              <Loader2 className="mx-auto h-8 w-8 animate-spin" />
              <p className="mt-2">Generating plan...</p>
            </div>
          )}
          {!isLoading && !optimization && (
            <div className="text-center text-muted-foreground">
              <p>Your resource plan will be displayed here once generated.</p>
            </div>
          )}
          {optimization && (
            <div className="space-y-4 w-full text-sm">
                <div>
                    <h3 className="font-semibold text-base mb-2">Resource Allocation Plan</h3>
                    <div className="p-3 bg-muted rounded-md whitespace-pre-wrap">{optimization.resourceAllocationPlan}</div>
                </div>
                <Separator />
                <div>
                    <h3 className="font-semibold text-base mb-2">Potential Bottlenecks</h3>
                    <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                       {optimization.potentialBottlenecks.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
