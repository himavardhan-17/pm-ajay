"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { FilePenLine, Send } from "lucide-react";
import { projects } from "@/lib/data";

const grievanceFormSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits." }),
  projectId: z.string().nonempty({ message: "Please select a project." }),
  category: z.string().nonempty({ message: "Please select a category." }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters." }),
  description: z.string().min(20, { message: "Description must be at least 20 characters." }),
});

type GrievanceFormValues = z.infer<typeof grievanceFormSchema>;

export function GrievanceForm() {
  const { toast } = useToast();
  const form = useForm<GrievanceFormValues>({
    resolver: zodResolver(grievanceFormSchema),
  });

  function onSubmit(data: GrievanceFormValues) {
    console.log(data);
    toast({
      title: "Grievance Submitted Successfully!",
      description: "Your grievance has been filed. You will be contacted shortly. Reference ID: GRV" + Date.now(),
    });
    form.reset({
        fullName: "",
        email: "",
        phone: "",
        projectId: "",
        category: "",
        subject: "",
        description: ""
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <FilePenLine />
                <span>Public Grievance Form</span>
            </CardTitle>
            <CardDescription>
              Please fill out the form below to submit your grievance. We will get back to you as soon as possible.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl><Input placeholder="Enter your full name" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
                <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl><Input placeholder="Enter your email" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )}/>
            </div>
            <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl><Input placeholder="Enter your phone number" {...field} /></FormControl>
                    <FormMessage />
                </FormItem>
            )}/>
            <FormField control={form.control} name="projectId" render={({ field }) => (
                <FormItem>
                    <FormLabel>Related Project (if applicable)</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select a project" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
            )}/>
             <FormField control={form.control} name="category" render={({ field }) => (
                <FormItem>
                    <FormLabel>Grievance Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="fund_misuse">Fund Misuse</SelectItem>
                            <SelectItem value="project_delay">Project Delay</SelectItem>
                            <SelectItem value="quality_issue">Poor Quality of Work</SelectItem>
                            <SelectItem value="corruption">Corruption/Bribery</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                </FormItem>
            )}/>
            <FormField control={form.control} name="subject" render={({ field }) => (
                <FormItem>
                    <FormLabel>Subject</FormLabel>
                    <FormControl><Input placeholder="A brief subject for your grievance" {...field} /></FormControl>
                    <FormMessage />
                </FormItem>
            )}/>
            <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem>
                    <FormLabel>Detailed Description</FormLabel>
                    <FormControl><Textarea rows={5} placeholder="Describe your issue in detail..." {...field} /></FormControl>
                    <FormDescription>Please provide as much detail as possible.</FormDescription>
                    <FormMessage />
                </FormItem>
            )}/>
          </CardContent>
          <CardFooter>
            <Button type="submit">
                <Send className="mr-2 h-4 w-4" />
                Submit Grievance
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
