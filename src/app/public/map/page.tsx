import { MapView } from "@/components/map-view";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Globe } from "lucide-react";

export default function PublicMapPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Globe />
            <span>PM-AJAY National Project Map</span>
        </CardTitle>
        <CardDescription>
          Explore all PM-AJAY projects across India. Click on a marker to see more details.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <MapView />
      </CardContent>
    </Card>
  );
}
