"use client";

import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

type Tender = {
    id: string;
    projectId: string;
    name: string;
    status: 'Open' | 'Closed';
    submissionDeadline: string;
    bids: number;
    description: string;
};

type TenderDialogProps = {
  tender?: Tender;
};

export function TenderDialog({ tender }: TenderDialogProps) {
  const { toast } = useToast();
  const isEditMode = !!tender;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // In a real app, you'd handle form submission here.
    toast({
      title: isEditMode ? "Tender Updated" : "Tender Created",
      description: `The tender "${tender?.name || 'New Tender'}" has been saved.`,
    });
  };

  return (
      <DialogContent className="sm:max-w-2xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{isEditMode ? "Edit Tender" : "Create New Tender"}</DialogTitle>
            <DialogDescription>
              {isEditMode ? "Make changes to the tender details here." : "Fill out the form to post a new project tender."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Tender Name
              </Label>
              <Input id="name" defaultValue={tender?.name} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="deadline" className="text-right">
                Deadline
              </Label>
              <Input id="deadline" type="date" defaultValue={tender?.submissionDeadline} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="description" className="text-right pt-2">
                Description
              </Label>
              <Textarea id="description" defaultValue={tender?.description} className="col-span-3" rows={5} />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
  );
}
