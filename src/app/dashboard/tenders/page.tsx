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
import { Hammer, Users, PlusCircle } from "lucide-react";
import { TenderDialog } from "@/components/admin/tender-dialog";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { TenderActions } from "@/components/admin/tender-actions";

export default function TendersPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle className="flex items-center gap-2">
                <Hammer />
                <span>Project Tenders</span>
            </CardTitle>
            <CardDescription>
            Manage and monitor all open and closed project tenders.
            </CardDescription>
        </div>
        <Dialog>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Create Tender
                </Button>
            </DialogTrigger>
            <TenderDialog />
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tender Name</TableHead>
              <TableHead className="hidden md:table-cell">Status</TableHead>
              <TableHead className="hidden sm:table-cell">Bids Received</TableHead>
              <TableHead className="text-right">Deadline</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tenders.map((tender) => (
              <TableRow key={tender.id}>
                <TableCell className="font-medium">
                  <div>{tender.name}</div>
                  <div className="text-sm text-muted-foreground">{tender.id}</div>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                   <Badge
                    variant={tender.status === "Open" ? "secondary" : "default"}
                    className={cn(tender.status === 'Open' && 'bg-green-600/20 text-green-700 border-green-600/30')}
                  >
                    {tender.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                    <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span>{tender.bids}</span>
                    </div>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">{tender.submissionDeadline}</TableCell>
                <TableCell className="text-right">
                    <TenderActions tender={tender} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
