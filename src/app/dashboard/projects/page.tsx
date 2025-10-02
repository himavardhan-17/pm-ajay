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
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ProjectDialog } from "@/components/admin/project-dialog";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { ProjectActions } from "@/components/admin/project-actions";

export default function ProjectsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Project Tracking</CardTitle>
          <CardDescription>
            A detailed list of all ongoing, completed, and at-risk projects.
          </CardDescription>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Create Project
            </Button>
          </DialogTrigger>
          <ProjectDialog />
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project Name</TableHead>
              <TableHead className="hidden md:table-cell">Agency</TableHead>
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
                    <div>{project.name}</div>
                    <div className="text-sm text-muted-foreground">{project.id}</div>
                </TableCell>
                <TableCell className="hidden md:table-cell">{project.agency}</TableCell>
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
                  <ProjectActions project={project} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
