import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle, Eye } from "lucide-react";
import Image from "next/image";

export default function PublicAboutPage() {
  const bgImage = "https://images.unsplash.com/photo-1590494065603-764cf4a40604?q=80&w=1974&auto=format&fit=crop";

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="relative h-56 w-full">
          <Image 
            src={bgImage} 
            alt="Indian Village" 
            layout="fill"
            objectFit="cover" 
            data-ai-hint="indian village"
          />
          <div className="absolute inset-0 bg-primary/70" />
        </div>
        <CardHeader className="text-center pt-8">
          <CardTitle className="text-4xl font-headline">About PM-AJAY</CardTitle>
          <CardDescription className="text-lg">
            Pradhan Mantri Anusuchit Jati Abhyuday Yojana
          </CardDescription>
        </CardHeader>
        <CardContent className="text-lg max-w-4xl mx-auto pb-8">
          <p className="mb-6 text-center text-muted-foreground">
            PM-AJAY is a comprehensive scheme by the Government of India aimed at the socio-economic betterment of Scheduled Caste (SC) communities by improving infrastructure in SC-dominant villages and creating income-generating opportunities.
          </p>
          <div className="space-y-8 mt-8">
            <div className="space-y-4 text-center">
              <h3 className="text-2xl font-semibold text-primary flex items-center justify-center gap-2"><CheckCircle /> Core Objectives</h3>
              <ul className="list-none space-y-2 text-muted-foreground">
                <li>To reduce poverty among the SC population by generating additional employment opportunities.</li>
                <li>To improve the socio-economic developmental indicators for SC-dominant villages.</li>
                <li>To increase literacy rates and reduce dropout rates among SC students.</li>
                <li>To ensure adequacy of infrastructure and basic services in SC-dominant villages.</li>
              </ul>
            </div>
            <div className="space-y-4 text-center">
               <h3 className="text-2xl font-semibold text-primary flex items-center justify-center gap-2"><Eye /> Our Commitment to Transparency</h3>
              <p className="text-muted-foreground">
                This public portal is a cornerstone of our commitment to transparency and accountability. Here, every citizen can track the progress of projects, view how funds are being utilized, and see the real-world impact of the PM-AJAY scheme. We believe that open governance is key to achieving our collective goals for a more developed and inclusive India.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
