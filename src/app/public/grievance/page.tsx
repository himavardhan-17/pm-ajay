import { GrievanceForm } from "@/components/public/grievance-form";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";


export default function FileGrievancePage() {
    return (
        <div className="bg-muted/40 min-h-screen">
             <header className="bg-background/80 backdrop-blur-sm border-b sticky top-0 z-10">
                <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                    <Link href="/public" className="text-lg font-bold font-headline text-primary">
                        File a Public Grievance
                    </Link>
                    <Button variant="outline" asChild>
                        <Link href="/public">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Public Portal
                        </Link>
                    </Button>
                </div>
            </header>

            <main className="container mx-auto p-4 md:p-6">
                <div className="max-w-2xl mx-auto">
                    <GrievanceForm />
                </div>
            </main>
             <footer className="py-6 border-t mt-8">
                <div className="container mx-auto px-4 md:px-6 text-center text-muted-foreground text-sm">
                &copy; 2024 Government of India. All rights reserved.
                </div>
            </footer>
        </div>
    )
}
