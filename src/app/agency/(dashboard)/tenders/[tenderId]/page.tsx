"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { tenders } from "@/lib/data";
import { notFound } from "next/navigation";
import { Gavel, GanttChartSquare, Calendar, Info, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AgencyTenderDetailsPage({ params }: { params: { tenderId: string } }) {
    const tender = tenders.find((t) => t.id === params.tenderId);

    if (!tender) {
        notFound();
    }

    return (
    <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileText />
                        <span>Tender Details</span>
                    </CardTitle>
                    <CardDescription>{tender.id}</CardDescription>
                </CardHeader>
                <CardContent>
                    <h3 className="text-xl font-semibold mb-2">{tender.name}</h3>
                    <p className="text-muted-foreground mb-6">{tender.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="font-semibold flex items-center gap-1"><Info className="w-4 h-4"/>Status</p>
                             <Badge
                                variant={tender.status === "Open" ? "secondary" : "default"}
                                className={cn(tender.status === 'Open' && 'bg-green-600/20 text-green-700 border-green-600/30')}
                            >
                                {tender.status}
                            </Badge>
                        </div>
                        <div>
                            <p className="font-semibold flex items-center gap-1"><Calendar className="w-4 h-4"/>Submission Deadline</p>
                            <p className="text-muted-foreground">{tender.submissionDeadline}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Gavel />
                        <span>Submit Your Bid</span>
                    </CardTitle>
                    <CardDescription>All fields are required.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="cost">Proposed Cost (in Lakhs)</Label>
                        <Input id="cost" placeholder="e.g., 50" type="number"/>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="timeline">Proposed Timeline (in Months)</Label>
                        <Input id="timeline" placeholder="e.g., 6" type="number"/>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="cover-letter">Cover Letter / Proposal</Label>
                        <Textarea id="cover-letter" placeholder="Explain why your agency is the best fit for this project..." rows={5}/>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">
                        <Gavel className="mr-2 h-4 w-4" />
                        Submit Bid
                    </Button>
                </CardFooter>
            </Card>
        </div>
    </div>
    );
}
