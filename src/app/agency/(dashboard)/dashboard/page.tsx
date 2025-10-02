import { KpiCard } from "@/components/kpi-card";
import { agencyKpiData, projects } from "@/lib/data";
import {
  Activity,
  Award,
  CircleDollarSign,
  PackageCheck,
  TrendingUp,
  TrendingDown,
  Clock,
} from "lucide-react";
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
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const icons = {
  "Active Projects": <Activity className="h-4 w-4 text-muted-foreground" />,
  "Funds Utilized": <CircleDollarSign className="h-4 w-4 text-muted-foreground" />,
  "Completion Rate": <PackageCheck className="h-4 w-4 text-muted-foreground" />,
  "Average Delay": <Clock className="h-4 w-4 text-muted-foreground" />,
};

// Assuming the logged in agency is 'InfraBuilders Ltd.' for demonstration
const agencyProjects = projects.filter(p => p.agency === 'InfraBuilders Ltd.');

export default function AgencyDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {agencyKpiData.map((kpi, index) => (
          <KpiCard
            key={index}
            title={kpi.title}
            value={kpi.value}
            change={kpi.change}
            changeType={kpi.changeType as "positive" | "negative"}
            icon={icons[kpi.title as keyof typeof icons]}
          />
        ))}
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>My Projects</CardTitle>
          <CardDescription>
            A list of your active and completed projects. Click on a project to view details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project Name</TableHead>
                <TableHead className="hidden md:table-cell">Status</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead className="hidden sm:table-cell text-right">End Date</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {agencyProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell className="font-medium">
                      <Link href={`/agency/dashboard/${project.id}`} className="hover:underline">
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
                   <TableCell className="hidden sm:table-cell text-right text-muted-foreground">{project.endDate}</TableCell>
                   <TableCell className="text-right">
                        <Button variant="outline" size="sm" asChild>
                            <Link href={`/agency/dashboard/${project.id}`}>View Details</Link>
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
