"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  File,
  Upload,
  GanttChartSquare,
  Milestone,
  Paperclip,
  CheckCircle,
  Clock,
  CircleDot,
  Save,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type Project = {
  id: string;
  name: string;
  agency: string;
  status: string;
  progress: number;
  startDate: string;
  endDate: string;
};

type Milestone = {
  id: string;
  projectId: string;
  name: string;
  status: "Completed" | "In Progress" | "Pending";
  dueDate: string;
};

type ProjectDetailsClientProps = {
  project: Project;
  milestones: Milestone[];
};

export function ProjectDetailsClient({ project, milestones: initialMilestones }: ProjectDetailsClientProps) {
  const [milestones, setMilestones] = useState(initialMilestones);
  const [hasChanges, setHasChanges] = useState(false);
  const { toast } = useToast();

  const handleMilestoneToggle = (milestoneId: string, checked: boolean) => {
    setMilestones(
      milestones.map((m) =>
        m.id === milestoneId
          ? { ...m, status: checked ? "Completed" : "In Progress" }
          : m
      )
    );
    setHasChanges(true);
  };
  
  const handleSaveChanges = () => {
    // Here you would typically make an API call to save the changes.
    // For this demo, we'll just show a toast notification.
    console.log("Saving changes:", milestones);
    toast({
        title: "Changes Saved",
        description: "Milestone statuses have been updated successfully.",
    });
    setHasChanges(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "In Progress":
        return <CircleDot className="w-4 h-4 text-blue-600 animate-pulse" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-600" />;
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <GanttChartSquare />
                <span>{project.name}</span>
            </CardTitle>
            <CardDescription>{project.id}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                    <p className="font-semibold">Status</p>
                    <Badge
                      variant={
                        project.status === "Completed"
                          ? "default"
                          : project.status === "On Track"
                          ? "secondary"
                          : "destructive"
                      }
                      className={cn(project.status === 'Completed' && 'bg-green-600/20 text-green-700 border-green-600/30', project.status === 'On Track' && 'bg-teal-600/20 text-teal-700 border-teal-600/30')}
                    >
                      {project.status}
                    </Badge>
                </div>
                 <div>
                    <p className="font-semibold">Agency</p>
                    <p className="text-muted-foreground">{project.agency}</p>
                </div>
                 <div>
                    <p className="font-semibold">Start Date</p>
                    <p className="text-muted-foreground">{project.startDate}</p>
                </div>
                 <div>
                    <p className="font-semibold">End Date</p>
                    <p className="text-muted-foreground">{project.endDate}</p>
                </div>
            </div>
            <div>
                <Label>Overall Progress</Label>
                <div className="flex items-center gap-2 mt-1">
                    <Progress value={project.progress} className="h-2" />
                    <span className="text-sm font-bold">{project.progress}%</span>
                </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row justify-between items-center">
            <div>
                <CardTitle className="flex items-center gap-2">
                    <Milestone />
                    <span>Project Milestones</span>
                </CardTitle>
                <CardDescription>Track and update the status of key project milestones.</CardDescription>
            </div>
             {hasChanges && (
                <Button onClick={handleSaveChanges}>
                    <Save className="mr-2 h-4 w-4" /> Save Changes
                </Button>
            )}
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">Done</TableHead>
                  <TableHead>Milestone</TableHead>
                  <TableHead className="text-right">Due Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {milestones.map((milestone) => (
                  <TableRow key={milestone.id}>
                    <TableCell>
                      <Checkbox 
                        checked={milestone.status === "Completed"}
                        onCheckedChange={(checked) => handleMilestoneToggle(milestone.id, !!checked)}
                       />
                    </TableCell>
                    <TableCell className="font-medium flex items-center gap-2">
                        {getStatusIcon(milestone.status)}
                        <span>{milestone.name}</span>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">{milestone.dueDate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Paperclip />
                <span>Document Submission</span>
            </CardTitle>
            <CardDescription>Upload required documents for verification and records.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="space-y-2">
                <Label htmlFor="doc-type">Document Type</Label>
                <Input id="doc-type" placeholder="e.g., Utilization Certificate" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="picture">Upload File</Label>
                <Input id="picture" type="file" />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              <Upload className="mr-2 h-4 w-4" /> Upload Document
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
