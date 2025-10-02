import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HeroPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover -z-20"
      >
        <source
          src="https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fvideoplayback.mp4?alt=media&token=9417f674-664d-434c-8124-22e065894aa8"
          type="video/mp4"
        />
      </video>
      <div className="fixed inset-0 bg-black/50 -z-10"></div>

      {/* Header */}
      <header className="px-4 lg:px-6 h-14 flex items-center bg-transparent z-10 border-b border-white/20">
        <Link href="/" className="flex items-center justify-center text-white">
          <Image
            src="https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fimage-removebg-preview%20(5).png?alt=media&token=2cd7ddea-a139-416c-ab42-d0f467cc4439"
            alt="Indian Emblem"
            width={40}
            height={40}
            className="animate-breathe"
          />
          <span className="ml-2 font-bold text-lg font-headline">PM-AJAY</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            className="text-sm font-medium hover:underline underline-offset-4 text-white"
            href="/login"
          >
            Admin Login
          </Link>
          <Link
            className="text-sm font-medium hover:underline underline-offset-4 text-white"
            href="/agency/login"
          >
            Agency Login
          </Link>
          <Link
            className="text-sm font-medium hover:underline underline-offset-4 text-white"
            href="/public"
          >
            Public Portal
          </Link>
        </nav>
      </header>

      {/* Main */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full h-[calc(100vh-56px)] relative isolate text-primary-foreground flex items-center justify-center">
  <div className="text-center space-y-6 px-4 md:px-6">
    {/* Big Emblem with Breathing Animation */}
    <div className="flex justify-center">
      <Image
        src="https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Fimage-removebg-preview%20(5).png?alt=media&token=2cd7ddea-a139-416c-ab42-d0f467cc4439"
        alt="Indian Emblem"
        width={160}
        height={160}
        className="animate-breathe drop-shadow-lg"
      />
    </div>

    <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-white">
      Empowering Governance Through Insight
    </h1>
    <p className="mx-auto max-w-[700px] text-white/90 md:text-xl rounded-md p-2">
      A unified platform for transparent and efficient monitoring of
      Pradhan Mantri Anusuchit Jati Abhyuday Yojana (PM-AJAY) projects.
    </p>
  </div>
</section>


        {/* Cards Section */}
        <section className="w-full py-12 md:py-24 bg-background/90">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-3 max-w-6xl mx-auto">
              {/* Admin Dashboard */}
              <Card className="flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Image
                      src="https://firebasestorage.googleapis.com/v0/b/inspire-x-1c8c6.firebasestorage.app/o/Photos%2Femblem.png?alt=media&token=49aa699d-caa1-4529-a07d-847e1d79b8b0"
                      alt="Indian Emblem"
                      width={28}
                      height={28}
                    />{" "}
                    Admin Dashboard
                  </CardTitle>
                  <CardDescription>
                    Full oversight and management of all projects, agencies, and
                    funds.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">
                    For government officials and administrative staff to monitor
                    the entire PM-AJAY ecosystem.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href="/login">
                      Admin Login <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>

              {/* Agency Portal */}
              <Card className="flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building2 /> Agency Portal
                  </CardTitle>
                  <CardDescription>
                    Manage your projects, submit reports, and track your
                    performance.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">
                    A dedicated portal for implementing agencies to interact
                    with the PM-AJAY scheme.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href="/agency/login">
                      Agency Login <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>

              {/* Public Transparency */}
              <Card className="flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe /> Public Transparency
                  </CardTitle>
                  <CardDescription>
                    View project progress, fund utilization, and impact in your
                    area.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">
                    Open access for citizens to view the progress and details of
                    PM-AJAY projects.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full">
                    <Link href="/public">
                      View Public Portal <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-background/90">
        <p className="text-xs text-muted-foreground">
          &copy; 2024 PM-AJAY Dashboard. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
