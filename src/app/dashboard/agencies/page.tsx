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
import { Star, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { agencies } from "@/lib/data";
import { AgencyDialog } from "@/components/admin/agency-dialog";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { AgencyActions } from "@/components/admin/agency-actions";

export default function AgenciesPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Agency Directory</CardTitle>
          <CardDescription>
            Comprehensive list of implementing and executing agencies.
          </CardDescription>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Agency
            </Button>
          </DialogTrigger>
          <AgencyDialog />
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Agency Name</TableHead>
              <TableHead className="hidden md:table-cell">Location</TableHead>
              <TableHead className="hidden md:table-cell">Rating</TableHead>
              <TableHead className="hidden sm:table-cell">Active Projects</TableHead>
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
                <TableCell className="hidden md:table-cell">{agency.location}</TableCell>
                <TableCell className="hidden md:table-cell">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-400" />
                    <span>{agency.rating.toFixed(1)}</span>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">{agency.activeProjects}</TableCell>
                <TableCell className="text-right">
                  <AgencyActions agency={agency} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
