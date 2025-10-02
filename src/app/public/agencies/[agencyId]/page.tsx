import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { notFound } from "next/navigation";
import { Building2, GanttChartSquare, Star, Mail, MapPin } from "lucide-react";
import { agencies, projects } from "@/lib/data";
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
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PublicAgencyDetailsPage({ params }: { params: { agencyId: string } }) {
    const agency = agencies.find(a => a.id === params.agencyId);

    if (!agency) {
        notFound();
    }

    const agencyProjects = projects.filter(p => p.agency === agency.name);

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                        <Building2 className="w-6 h-6" />
                        <span>{agency.name}</span>
                    </CardTitle>
                    <CardDescription>{agency.id}</CardDescription>
                </CardHeader>
                <CardContent>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div className="flex flex-col gap-1">
                            <p className="font-semibold text-muted-foreground flex items-center gap-1"><MapPin className="w-4 h-4" /> Location</p>
                            <p>{agency.location}</p>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="font-semibold text-muted-foreground flex items-center gap-1"><Mail className="w-4 h-4" /> Contact</p>
                            <p className="text-primary hover:underline">
                                <a href={`mailto:${agency.contact}`}>{agency.contact}</a>
                            </p>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="font-semibold text-muted-foreground flex items-center gap-1"><Star className="w-4 h-4" /> Rating</p>
                            <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-400" />
                                <span>{agency.rating.toFixed(1)} / 5.0</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <p className="font-semibold text-muted-foreground flex items-center gap-1"><GanttChartSquare className="w-4 h-4" /> Active Projects</p>
                            <p>{agency.activeProjects}</p>
                        </div>
                     </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Projects by {agency.name}</CardTitle>
                    <CardDescription>List of all projects managed by this agency.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Project Name</TableHead>
                            <TableHead className="hidden md:table-cell">Status</TableHead>
                            <TableHead>Progress</TableHead>
                            <TableHead>
                                <span className="sr-only">Actions</span>
                            </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {agencyProjects.map((project) => (
                            <TableRow key={project.id}>
                                <TableCell className="font-medium">
                                    <div>{project.name}</div>
                                    <div className="text-sm text-muted-foreground">{project.id}</div>
                                </TableCell>
                                <TableCell className="hidden md:table-cell">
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
                                </TableCell>
                                <TableCell>
                                <div className="flex items-center gap-2">
                                    <Progress value={project.progress} className="h-2" />
                                    <span className="text-sm text-muted-foreground">{project.progress}%</span>
                                </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button asChild size="sm" variant="outline">
                                        <Link href={`/public/projects/${project.id}`}>View Details</Link>
                                    </Button>
                                </TableCell>
                            </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
