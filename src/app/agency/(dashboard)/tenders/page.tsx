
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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { tenders } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Hammer, Users } from "lucide-react";
import Link from "next/link";

export default function AgencyTendersPage() {
  const openTenders = tenders.filter(t => t.status === 'Open');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Hammer />
            <span>Available Tenders</span>
        </CardTitle>
        <CardDescription>
          Browse and bid on new project opportunities.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tender Name</TableHead>
              <TableHead className="hidden sm:table-cell">Bids Submitted</TableHead>
              <TableHead className="text-right">Deadline</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {openTenders.map((tender) => (
              <TableRow key={tender.id}>
                <TableCell className="font-medium">
                  <div>{tender.name}</div>
                  <div className="text-sm text-muted-foreground">{tender.id}</div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                    <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span>{tender.bids}</span>
                    </div>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">{tender.submissionDeadline}</TableCell>
                <TableCell className="text-right">
                    <Button variant="outline" size="sm" asChild>
                        <Link href={`/agency/tenders/${tender.id}`}>View & Bid</Link>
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
