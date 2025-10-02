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
import { PlusCircle, UserCheck, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { workers, projects } from "@/lib/data";
import { WorkerDialog } from "@/components/agency/worker-dialog";
import { cn } from "@/lib/utils";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { WorkerActions } from "@/components/agency/worker-actions";

// Assuming the logged in agency is 'InfraBuilders Ltd.' for demonstration
const agencyWorkers = workers.filter(w => w.agencyId === 'AGN-001');
const agencyProjects = projects.filter(p => p.agency === 'InfraBuilders Ltd.');


export default function AgencyWorkersPage() {
  const getProjectName = (projectId: string | null) => {
    if (!projectId) return <span className="text-muted-foreground">Not Assigned</span>;
    const project = projects.find(p => p.id === projectId);
    return project?.name || <span className="text-muted-foreground">Unknown Project</span>;
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Worker Management</CardTitle>
          <CardDescription>
            Manage your agency's workforce and their project assignments.
          </CardDescription>
        </div>
        <Dialog>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Worker
                </Button>
            </DialogTrigger>
            <WorkerDialog projects={agencyProjects} />
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Worker Name</TableHead>
              <TableHead className="hidden md:table-cell">Skills</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Assigned Project</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {agencyWorkers.map((worker) => (
              <TableRow key={worker.id}>
                <TableCell className="font-medium">
                  <div>{worker.name}</div>
                  <div className="text-sm text-muted-foreground">{worker.id}</div>
                </TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">{worker.skills}</TableCell>
                <TableCell>
                  <Badge
                    variant={worker.status === "Active" ? "secondary" : "outline"}
                    className={cn(worker.status === 'Active' && 'bg-green-600/20 text-green-700 border-green-600/30')}
                  >
                    {worker.status === 'Active' ? <UserCheck className="w-3 h-3 mr-1" /> : <UserX className="w-3 h-3 mr-1" />}
                    {worker.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {getProjectName(worker.assignedProject)}
                </TableCell>
                <TableCell className="text-right">
                  <WorkerActions worker={worker} projects={agencyProjects} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
