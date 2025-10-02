"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { projects, projectMilestones, agencies } from "@/lib/data";
import { notFound } from "next/navigation";
import {
  GanttChartSquare,
  Milestone,
  CheckCircle,
  Clock,
  CircleDot,
  Building,
  Calendar,
  Banknote,
  Wallet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function PublicProjectDetailsPage({ params }: { params: { projectId: string } }) {
    const project = projects.find((p) => p.id === params.projectId);
    const milestones = projectMilestones.filter((m) => m.projectId === params.projectId);
    const agency = agencies.find(a => a.name === project?.agency);

    if (!project) {
        notFound();
    }
    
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

    const fundsUtilizationRate = (project.fundsUtilized / project.fundsAllocated) * 100;

    return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                    <GanttChartSquare />
                    <span>{project.name}</span>
                </div>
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
            </CardTitle>
            <CardDescription>{project.id}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="flex flex-col gap-1">
                    <p className="font-semibold text-muted-foreground flex items-center gap-1"><Building className="w-4 h-4" /> Agency</p>
                     {agency ? (
                        <Link href={`/public/agencies/${agency.id}`} className="text-primary hover:underline">{project.agency}</Link>
                    ) : (
                        <p>{project.agency}</p>
                    )}
                </div>
                 <div className="flex flex-col gap-1">
                    <p className="font-semibold text-muted-foreground flex items-center gap-1"><Calendar className="w-4 h-4" /> Start Date</p>
                    <p>{project.startDate}</p>
                </div>
                 <div className="flex flex-col gap-1">
                    <p className="font-semibold text-muted-foreground flex items-center gap-1"><Calendar className="w-4 h-4" /> End Date</p>
                    <p>{project.endDate}</p>
                </div>
            </div>
            <div>
                <label className="text-sm font-medium">Overall Progress</label>
                <div className="flex items-center gap-2 mt-1">
                    <Progress value={project.progress} className="h-2" />
                    <span className="text-sm font-bold">{project.progress}%</span>
                </div>
            </div>
             <div>
                <label className="text-sm font-medium">Fund Utilization</label>
                <div className="flex items-center gap-2 mt-1">
                    <Progress value={fundsUtilizationRate} className="h-2" />
                    <span className="text-sm font-bold">{fundsUtilizationRate.toFixed(1)}%</span>
                </div>
                 <div className="grid grid-cols-2 gap-4 text-sm mt-2">
                    <div className="flex flex-col gap-1">
                        <p className="font-semibold text-muted-foreground flex items-center gap-1"><Banknote className="w-4 h-4" /> Allocated</p>
                        <p>₹{project.fundsAllocated.toLocaleString()} Cr</p>
                    </div>
                     <div className="flex flex-col gap-1">
                        <p className="font-semibold text-muted-foreground flex items-center gap-1"><Wallet className="w-4 h-4" /> Utilized</p>
                        <p>₹{project.fundsUtilized.toLocaleString()} Cr</p>
                    </div>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-1">
         <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Milestone />
                <span>Project Milestones</span>
            </CardTitle>
            <CardDescription>Key stages and their current status.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Milestone</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {milestones.length > 0 ? milestones.map((milestone) => (
                  <TableRow key={milestone.id}>
                    <TableCell className="font-medium">
                        {milestone.name}
                    </TableCell>
                    <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                            {getStatusIcon(milestone.status)}
                            <span className="text-muted-foreground text-xs">{milestone.status}</span>
                        </div>
                    </TableCell>
                  </TableRow>
                )) : (
                    <TableRow>
                        <TableCell colSpan={2} className="text-center text-muted-foreground">
                            No milestones defined for this project.
                        </TableCell>
                    </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
    );
}
