"use client";

import {
  Card,
  CardContent,
  CardDescription,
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
import {
  GanttChartSquare,
  Milestone,
  CheckCircle,
  Clock,
  CircleDot,
  Building,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";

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
  name:string;
  status: "Completed" | "In Progress" | "Pending";
  dueDate: string;
};

type PublicProjectDetailsProps = {
  project: Project;
  milestones: Milestone[];
};

export function PublicProjectDetails({ project, milestones }: PublicProjectDetailsProps) {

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
    <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
                <GanttChartSquare className="w-8 h-8 text-primary"/>
                <span>{project.name}</span>
            </CardTitle>
            <CardDescription>{project.id}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                    <p className="font-semibold text-base">Status</p>
                    <Badge
                      variant={
                        project.status === "Completed"
                          ? "default"
                          : project.status === "On Track"
                          ? "secondary"
                          : "destructive"
                      }
                      className={cn('mt-1', project.status === 'Completed' && 'bg-green-600/20 text-green-700 border-green-600/30', project.status === 'On Track' && 'bg-teal-600/20 text-teal-700 border-teal-600/30')}
                    >
                      {project.status}
                    </Badge>
                </div>
                 <div>
                    <p className="font-semibold text-base flex items-center gap-1.5"><Building className="w-4 h-4"/>Agency</p>
                    <p className="text-muted-foreground mt-1">{project.agency}</p>
                </div>
                 <div>
                    <p className="font-semibold text-base flex items-center gap-1.5"><Calendar className="w-4 h-4"/>Start Date</p>
                    <p className="text-muted-foreground mt-1">{project.startDate}</p>
                </div>
                 <div>
                    <p className="font-semibold text-base flex items-center gap-1.5"><Calendar className="w-4 h-4"/>End Date</p>
                    <p className="text-muted-foreground mt-1">{project.endDate}</p>
                </div>
            </div>
            <div>
                <label className="font-semibold text-base">Overall Progress</label>
                <div className="flex items-center gap-3 mt-2">
                    <Progress value={project.progress} className="h-3" />
                    <span className="text-lg font-bold text-primary">{project.progress}%</span>
                </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
                <Milestone className="w-6 h-6 text-primary"/>
                <span>Project Milestones</span>
            </CardTitle>
            <CardDescription>Key stages of the project and their current status.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Milestone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Due Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {milestones.map((milestone) => (
                  <TableRow key={milestone.id}>
                    <TableCell className="font-medium">
                        {milestone.name}
                    </TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                            {getStatusIcon(milestone.status)}
                            <span>{milestone.status}</span>
                        </div>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">{milestone.dueDate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
  );
}
