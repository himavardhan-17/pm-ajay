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
import { MoreHorizontal, ShieldAlert, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { grievances } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function GrievancesPage() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Resolved":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "Pending":
        return <Clock className="w-4 h-4 text-yellow-600" />;
      default:
        return <ShieldAlert className="w-4 h-4 text-red-600" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <ShieldAlert />
            <span>Public Grievance Redressal</span>
        </CardTitle>
        <CardDescription>
          A centralized portal to track and manage grievances filed by the public.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Grievance ID</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="hidden md:table-cell">Project ID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden sm:table-cell text-right">Submitted On</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {grievances.map((grievance) => (
              <TableRow key={grievance.id}>
                <TableCell className="font-medium">
                  <div>{grievance.id}</div>
                </TableCell>
                <TableCell>{grievance.category}</TableCell>
                <TableCell className="hidden md:table-cell">{grievance.projectId}</TableCell>
                <TableCell>
                   <Badge
                    variant={
                      grievance.status === "Resolved"
                        ? "default"
                        : grievance.status === "Pending"
                        ? "secondary"
                        : "destructive"
                    }
                    className={cn(grievance.status === 'Resolved' && 'bg-green-600/20 text-green-700 border-green-600/30', grievance.status === 'Pending' && 'bg-yellow-600/20 text-yellow-700 border-yellow-600/30')}
                  >
                    <div className="flex items-center gap-1">
                        {getStatusIcon(grievance.status)}
                        <span>{grievance.status}</span>
                    </div>
                  </Badge>
                </TableCell>
                <TableCell className="hidden sm:table-cell text-right text-muted-foreground">{grievance.submittedOn}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Grievance</DropdownMenuItem>
                      <DropdownMenuItem>Assign to Agency</DropdownMenuItem>
                      <DropdownMenuItem>Mark as Resolved</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
