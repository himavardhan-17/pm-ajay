import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Building2, Shield } from "lucide-react";

export default function AgencyLoginPage() {
  const bgImage = PlaceHolderImages.find(img => img.id === 'agency-background');

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold font-headline text-primary">Agency Portal</h1>
            <p className="text-balance text-muted-foreground">
              Enter your agency credentials to access your dashboard
            </p>
          </div>
          <form className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="agency-id">Agency ID</Label>
              <Input
                id="agency-id"
                type="text"
                placeholder="AGN-001"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="#"
                  className="ml-auto inline-block text-sm underline"
                >
                  Forgot your password?
                </Link>
              </div>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full" asChild>
                <Link href="/agency/dashboard">Login</Link>
            </Button>
            <div className="mt-4 text-center text-sm">
                Part of the PM-AJAY initiative?
                <Link href="/login" className="underline ml-1">
                    Admin Login
                </Link>
            </div>
          </form>
        </div>
      </div>
      <div className="hidden bg-muted lg:block relative">
        {bgImage && (
            <Image
                src={bgImage.imageUrl}
                alt="Agency office background"
                data-ai-hint={bgImage.imageHint}
                fill
                className="object-cover"
            />
        )}
        <div className="absolute inset-0 bg-primary/80 flex flex-col items-center justify-center text-primary-foreground p-12 text-center">
            <Building2 size={64} className="mb-4" />
            <h2 className="text-4xl font-headline font-bold mb-4">Partners in Progress</h2>
            <p className="text-lg text-primary-foreground/80">
                Manage your projects, track progress, and contribute to the success of the Pradhan Mantri Anusuchit Jati Abhyuday Yojana (PM-AJAY).
            </p>
        </div>
      </div>
    </div>
  );
}
