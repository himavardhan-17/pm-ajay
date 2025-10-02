"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Scale, GanttChartSquare, Calendar, Banknote, Wallet } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { cn } from '@/lib/utils';
import { Separator } from '../ui/separator';

type Project = {
    id: string;
    name: string;
    agency: string;
    status: string;
    progress: number;
    startDate: string;
    endDate: string;
    fundsAllocated: number;
    fundsUtilized: number;
};

type CompareClientProps = {
    allProjects: Project[];
};

const ComparisonCard = ({ project }: { project: Project | null }) => {
    if (!project) {
        return (
            <div className="flex items-center justify-center h-full min-h-[300px] border border-dashed rounded-lg bg-muted/50">
                <p className="text-muted-foreground">Select a project to compare</p>
            </div>
        )
    }

    const fundsUtilizationRate = (project.fundsUtilized / project.fundsAllocated) * 100;

    return (
        <Card className="h-full">
            <CardHeader className="pb-4">
                <CardTitle className="text-lg">{project.name}</CardTitle>
                <CardDescription>{project.id}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                <div>
                     <p className="font-semibold text-muted-foreground text-xs">Status</p>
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

                <Separator />

                <div>
                    <p className="font-semibold text-muted-foreground text-xs">Timeline</p>
                    <div className="mt-1 flex items-center gap-1">
                        <Calendar className="w-4 h-4"/>
                        <span>{project.startDate} to {project.endDate}</span>
                    </div>
                </div>

                <Separator />
                
                <div>
                    <label className="font-semibold text-muted-foreground text-xs">Progress</label>
                    <div className="flex items-center gap-2 mt-1">
                        <Progress value={project.progress} className="h-2 flex-1" />
                        <span className="font-bold">{project.progress}%</span>
                    </div>
                </div>

                <Separator />

                <div>
                    <label className="font-semibold text-muted-foreground text-xs">Fund Utilization</label>
                     <div className="mt-2 space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="flex items-center gap-1"><Banknote className="w-4 h-4"/> Allocated</span>
                            <span>₹{project.fundsAllocated.toLocaleString()} Cr</span>
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="flex items-center gap-1"><Wallet className="w-4 h-4"/> Utilized</span>
                            <span>₹{project.fundsUtilized.toLocaleString()} Cr</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        <Progress value={fundsUtilizationRate} className="h-2 flex-1" />
                        <span className="font-bold">{fundsUtilizationRate.toFixed(1)}%</span>
                    </div>
                </div>

            </CardContent>
        </Card>
    )
}


export function CompareClient({ allProjects }: CompareClientProps) {
    const [project1, setProject1] = useState<Project | null>(null);
    const [project2, setProject2] = useState<Project | null>(null);
    const [project3, setProject3] = useState<Project | null>(null);

    const handleSelect = (projectNumber: number, projectId: string) => {
        const selected = allProjects.find(p => p.id === projectId) || null;
        if (projectNumber === 1) setProject1(selected);
        if (projectNumber === 2) setProject2(selected);
        if (projectNumber === 3) setProject3(selected);
    }
    
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Scale />
                    <span>Project Comparison Tool</span>
                </CardTitle>
                <CardDescription>
                    Select up to three projects to see a side-by-side comparison of their key metrics.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Selectors */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[1, 2, 3].map(num => (
                        <div key={num} className="space-y-2">
                             <label className="text-sm font-medium">Project {num}</label>
                            <Select onValueChange={(value) => handleSelect(num, value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a project" />
                                </SelectTrigger>
                                <SelectContent>
                                    {allProjects.map(p => (
                                        <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    ))}
                </div>

                {/* Comparison Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <ComparisonCard project={project1} />
                    <ComparisonCard project={project2} />
                    <ComparisonCard project={project3} />
                </div>
            </CardContent>
        </Card>
    );
}