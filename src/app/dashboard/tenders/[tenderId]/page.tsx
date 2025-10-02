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
import { tenders, bids } from "@/lib/data";
import { notFound } from "next/navigation";
import { Award, GanttChartSquare, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TenderBidsPage({ params }: { params: { tenderId: string } }) {
    const tender = tenders.find((t) => t.id === params.tenderId);
    const tenderBids = bids.filter((b) => b.tenderId === params.tenderId);

    if (!tender) {
        notFound();
    }

    return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <GanttChartSquare />
                    <span>Tender Details</span>
                </CardTitle>
                <CardDescription>Review the details for tender: {tender.id}</CardDescription>
            </CardHeader>
            <CardContent>
                <h3 className="text-xl font-semibold mb-2">{tender.name}</h3>
                <p className="text-muted-foreground mb-4">{tender.description}</p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                        <p className="font-semibold">Status</p>
                         <Badge
                            variant={tender.status === "Open" ? "secondary" : "default"}
                            className={cn(tender.status === 'Open' && 'bg-green-600/20 text-green-700 border-green-600/30')}
                        >
                            {tender.status}
                        </Badge>
                    </div>
                    <div>
                        <p className="font-semibold">Submission Deadline</p>
                        <p className="text-muted-foreground">{tender.submissionDeadline}</p>
                    </div>
                    <div>
                        <p className="font-semibold">Bids Received</p>
                        <p className="text-muted-foreground">{tender.bids}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
        <Card>
        <CardHeader>
            <CardTitle>Submitted Bids</CardTitle>
            <CardDescription>
            List of all bids received for this tender.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Agency</TableHead>
                <TableHead>Proposed Cost</TableHead>
                <TableHead>Proposed Timeline</TableHead>
                <TableHead className="hidden md:table-cell">Status</TableHead>
                <TableHead>
                    <span className="sr-only">Actions</span>
                </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {tenderBids.map((bid) => (
                <TableRow key={bid.id}>
                    <TableCell className="font-medium">
                        <div>{bid.agencyName}</div>
                        <div className="text-sm text-muted-foreground">{bid.agencyId}</div>
                    </TableCell>
                    <TableCell>{bid.proposedCost}</TableCell>
                    <TableCell>{bid.proposedTimeline}</TableCell>
                    <TableCell className="hidden md:table-cell">
                        <Badge variant={bid.status === "Awarded" ? "default" : "secondary"}>
                           {bid.status === 'Awarded' && <Star className="w-3 h-3 mr-1" />}
                           {bid.status}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        {tender.status === 'Open' && bid.status !== 'Awarded' && (
                             <Button size="sm">
                                <Award className="mr-2 h-4 w-4" /> Award Project
                            </Button>
                        )}
                        {bid.status === 'Awarded' && (
                             <Button size="sm" variant="secondary" disabled>
                                <Award className="mr-2 h-4 w-4" /> Awarded
                            </Button>
                        )}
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
