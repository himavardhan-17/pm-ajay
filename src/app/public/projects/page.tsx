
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
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import { GanttChartSquare, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

export default function PublicProjectsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <GanttChartSquare />
            <span>All Projects</span>
        </CardTitle>
        <CardDescription>
          Browse all projects under the PM-AJAY scheme. Click on a project for more details.
        </CardDescription>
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
            {projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">
                    <Link href={`/public/projects/${project.id}`} className="hover:underline">
                        <div>{project.name}</div>
                        <div className="text-sm text-muted-foreground">{project.id}</div>
                    </Link>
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
                    <Button variant="outline" size="sm" asChild>
                        <Link href={`/public/projects/${project.id}`}>
                            View Details
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
