import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ArrowRight, GanttChartSquare } from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";

export default function PublicProjectsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GanttChartSquare />
          <span>Public Project Dashboard</span>
        </CardTitle>
        <CardDescription>
          An overview of all projects under the PM-AJAY scheme, open for public view.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project Name</TableHead>
              <TableHead className="hidden md:table-cell">Agency</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden sm:table-cell">Progress</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">
                  <div>{project.name}</div>
                  <div className="text-sm text-muted-foreground">{project.id}</div>
                </TableCell>
                <TableCell className="hidden md:table-cell">{project.agency}</TableCell>
                <TableCell>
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
                <TableCell className="hidden sm:table-cell">
                    <Progress value={project.progress} className="h-2" />
                </TableCell>
                <TableCell className="text-right">
                    <Button variant="outline" size="sm" asChild>
                        <Link href={`/public/projects/${project.id}`}>View Details <ArrowRight className="ml-2 h-4 w-4"/></Link>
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
