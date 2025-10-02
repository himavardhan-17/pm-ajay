import { KpiCard } from "@/components/kpi-card";
import { kpiData, recentActivity } from "@/lib/data";
import {
  Banknote,
  Building,
  CheckCircle2,
  FolderKanban,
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
import { ProjectStatusChart } from "@/components/charts/project-status-chart";
import { FundDistributionChart } from "@/components/charts/fund-distribution-chart";

const icons = {
  "Total Projects": <FolderKanban className="h-4 w-4 text-muted-foreground" />,
  "Funds Allocated": <Banknote className="h-4 w-4 text-muted-foreground" />,
  "Projects Completed": <CheckCircle2 className="h-4 w-4 text-muted-foreground" />,
  "Active Agencies": <Building className="h-4 w-4 text-muted-foreground" />,
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi, index) => (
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

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
            <ProjectStatusChart />
        </div>
        <div className="lg:col-span-3">
            <FundDistributionChart />
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            An overview of the latest events and alerts in the system.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead className="hidden sm:table-cell">Type</TableHead>
                <TableHead className="text-right">Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentActivity.map((activity) => (
                <TableRow key={activity.id}>
                  <TableCell>
                    <div className="font-medium">{activity.description}</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant={activity.type === 'risk' ? 'destructive' : 'secondary'}>{activity.type}</Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {activity.timestamp}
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
