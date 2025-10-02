import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Globe } from "lucide-react";

// Tailwind doesn't have breathing built-in, so we add a custom animation
// Add this to your global CSS (e.g., globals.css):
//
// @keyframes breathe {
//   0%, 100% { transform: scale(1); }
//   50% { transform: scale(1.08); }
// }
// .animate-breathe {
//   animation: breathe 3s ease-in-out infinite;
// }

export default function LoginPage() {
  const emblemUrl =
    "https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fimage-removebg-preview%20(5).png?alt=media&token=2cd7ddea-a139-416c-ab42-d0f467cc4439";

  const bgUrl =
    "https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fmaahid-photos-RD05jMWi5Go-unsplash-850x580.webp?alt=media&token=3e06cbad-9f2c-4302-a2dc-4a667a91455e";

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2">
      {/* LEFT SIDE (Login Form) */}
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <Image
              src={emblemUrl}
              alt="Indian Emblem"
              width={100}
              height={100}
              className="mx-auto animate-breathe"
            />
            <h1 className="text-3xl font-bold font-headline text-primary mt-2">
              PM-AJAY Dashboard
            </h1>
            <p className="text-balance text-muted-foreground">
              Government of India Initiative
            </p>
          </div>
          <form className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m.modi@gov.in"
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
              <Link href="/dashboard">Login</Link>
            </Button>
            <Button variant="outline" className="w-full">
              Login with NIC Account
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            <Link
              href="/public"
              className="underline inline-flex items-center gap-2"
            >
              <Globe className="w-4 h-4" />
              View Public Transparency Portal
            </Link>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE (Background + Text) */}
      <div className="hidden bg-muted lg:block relative">
        <Image
          src={bgUrl}
          alt="Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/80 flex flex-col items-center justify-center text-primary-foreground p-12 text-center">
          <Image
            src={emblemUrl}
            alt="Indian Emblem"
            width={140}
            height={140}
            className="mb-4 animate-breathe"
          />
          <h2 className="text-4xl font-headline font-bold mb-4">
            Empowering Governance Through Insight
          </h2>
          <p className="text-lg text-primary-foreground/80">
            A unified platform for transparent and efficient monitoring of
            Pradhan Mantri Anusuchit Jati Abhyuday Yojana (PM-AJAY) projects.
          </p>
        </div>
      </div>
    </div>
  );
}
