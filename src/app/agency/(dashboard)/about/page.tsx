import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Image from "next/image";

export default function AgencyAboutPage() {
  const bgImage = "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2070&auto=format&fit=crop";

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="relative h-48 w-full">
          <Image 
            src={bgImage} 
            alt="Team Collaboration" 
            layout="fill"
            objectFit="cover" 
            data-ai-hint="collaboration meeting"
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <CardHeader className="text-center pt-8">
          <CardTitle className="text-4xl font-headline">Our Mission as Partners in Progress</CardTitle>
          <CardDescription className="text-lg">
            Empowering India's development through dedicated and efficient project execution.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-lg max-w-4xl mx-auto pb-8">
          <p className="mb-6 text-center">
            As a registered implementation agency for the Pradhan Mantri Anusuchit Jati Abhyuday Yojana (PM-AJAY), we are at the forefront of national development. This portal is our dedicated hub for managing projects, ensuring transparency, and collaborating effectively with the government to achieve our shared goals.
          </p>
          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-primary flex items-center gap-2"><CheckCircle /> Our Role</h3>
              <p className="text-muted-foreground">
                We are responsible for the on-the-ground execution of PM-AJAY projects. From initial bidding on tenders to final project completion, our commitment is to deliver quality, on-time results that make a tangible impact on the lives of citizens in Scheduled Caste-dominant villages.
              </p>
            </div>
            <div className="space-y-4">
               <h3 className="text-2xl font-semibold text-primary flex items-center gap-2"><CheckCircle /> How This Portal Helps Us</h3>
              <p className="text-muted-foreground">
                This digital platform streamlines our workflow. It allows us to track project milestones, manage our workforce, submit reports, and analyze competitive landscapes. By centralizing these functions, we can focus more on what truly matters: building a stronger, more inclusive India.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
