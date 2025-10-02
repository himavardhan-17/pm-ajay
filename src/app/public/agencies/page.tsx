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
import { Star, Building2, GanttChartSquare, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { agencies, projects } from "@/lib/data";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function PublicAgenciesPage() {
  const getAgencyProjectCount = (agencyName: string) => {
    return projects.filter(p => p.agency === agencyName).length;
  };

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle className="flex items-center gap-2"><Building2 /> Agency Directory</CardTitle>
          <CardDescription>
            A comprehensive list of implementing agencies involved in the PM-AJAY scheme.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Agency Name</TableHead>
              <TableHead className="hidden md:table-cell">Location</TableHead>
              <TableHead className="hidden sm:table-cell">Rating</TableHead>
              <TableHead>Projects</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {agencies.map((agency) => (
              <TableRow key={agency.id}>
                <TableCell className="font-medium">
                  <div>{agency.name}</div>
                  <div className="text-sm text-muted-foreground">{agency.id}</div>
                </TableCell>
                <TableCell className="hidden md:table-cell text-muted-foreground">{agency.location}</TableCell>
                <TableCell className="hidden sm:table-cell">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-400" />
                    <span className="text-muted-foreground">{agency.rating.toFixed(1)}</span>
                  </div>
                </TableCell>
                <TableCell>
                    <div className="flex items-center gap-2">
                        <GanttChartSquare className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{getAgencyProjectCount(agency.name)}</span>
                    </div>
                </TableCell>
                <TableCell className="text-right">
                    <Button asChild variant="outline" size="sm">
                        <Link href={`/public/agencies/${agency.id}`}>View Details</Link>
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
