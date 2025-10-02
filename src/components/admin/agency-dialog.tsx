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
import { useToast } from "@/hooks/use-toast";

type Agency = {
  id: string;
  name: string;
  location: string;
  rating: number;
  activeProjects: number;
  contact: string;
};

type AgencyDialogProps = {
  agency?: Agency;
};

export function AgencyDialog({ agency }: AgencyDialogProps) {
  const { toast } = useToast();
  const isEditMode = !!agency;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // In a real app, you'd handle form submission here.
    toast({
      title: isEditMode ? "Agency Updated" : "Agency Added",
      description: `The agency "${agency?.name || 'New Agency'}" has been saved.`,
    });
  };

  return (
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{isEditMode ? "Edit Agency" : "Add New Agency"}</DialogTitle>
            <DialogDescription>
              {isEditMode ? "Make changes to the agency profile here." : "Add a new agency to the directory."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input id="name" defaultValue={agency?.name} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="location" className="text-right">
                Location
              </Label>
              <Input id="location" defaultValue={agency?.location} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="contact" className="text-right">
                Contact Email
              </Label>
              <Input id="contact" type="email" defaultValue={agency?.contact} className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
  );
}
