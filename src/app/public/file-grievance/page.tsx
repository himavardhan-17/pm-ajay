
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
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
import { ShieldQuestion, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const grievanceSchema = z.object({
  projectId: z.string().optional(),
  category: z.string({ required_error: "Please select a category." }),
  description: z.string().min(20, {
    message: "Description must be at least 20 characters.",
  }),
  name: z.string().min(2, "Name is required."),
  contact: z.string().email("Please enter a valid email address."),
});

export default function FileGrievancePage() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof grievanceSchema>>({
    resolver: zodResolver(grievanceSchema),
    defaultValues: {
      projectId: "",
      name: "",
      contact: "",
      description: "",
    },
  });

  function onSubmit(values: z.infer<typeof grievanceSchema>) {
    console.log(values);
    toast({
      title: "Grievance Submitted",
      description: "Thank you! Your grievance has been successfully submitted.",
    });
    form.reset();
  }

  return (
    <div className="flex justify-center items-start py-8 px-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldQuestion className="w-6 h-6" />
            <span>File a Grievance</span>
          </CardTitle>
          <CardDescription>
            Report an issue or provide feedback on a PM-AJAY project. Your voice matters.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Grievance Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="delay">Project Delay</SelectItem>
                        <SelectItem value="quality">Poor Quality of Work</SelectItem>
                        <SelectItem value="funds">Fund Misuse</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="projectId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project ID (if known)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., PROJ-001" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Detailed Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Please describe the issue in detail..."
                        rows={6}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your full name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contact"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="name@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit">
                <Send className="mr-2 h-4 w-4" />
                Submit Grievance
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
