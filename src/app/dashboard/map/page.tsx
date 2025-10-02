import { MapView } from "@/components/map-view";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function MapPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Geospatial Project Visualization</CardTitle>
        <CardDescription>
          Interactive map of India showcasing all PM-AJAY projects with color-coded status indicators.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <MapView />
      </CardContent>
    </Card>
  );
}
