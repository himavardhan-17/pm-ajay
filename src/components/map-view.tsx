"use client";
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const projects = [
  { id: 1, name: 'Project Alpha - Delhi', status: 'On Track', position: { lat: 28.6139, lng: 77.2090 } },
  { id: 2, name: 'Project Beta - Mumbai', status: 'Delayed', position: { lat: 19.0760, lng: 72.8777 } },
  { id: 3, name: 'Project Gamma - Bangalore', status: 'Completed', position: { lat: 12.9716, lng: 77.5946 } },
  { id: 4, name: 'Project Delta - Chennai', status: 'At Risk', position: { lat: 13.0827, lng: 80.2707 } },
  { id: 5, name: 'Project Epsilon - Kolkata', status: 'On Track', position: { lat: 22.5726, lng: 88.3639 } },
];

export function MapView() {
  const [apiKey, setApiKey] = useState<string | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);

  useEffect(() => {
    // Reading the env variable only on the client side
    setApiKey(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY);
  }, []);

  if (!apiKey) {
    return (
      <div className="flex h-[70vh] w-full items-center justify-center rounded-lg border border-dashed bg-muted">
        <div className="text-center text-muted-foreground">
          <p className="font-semibold">Google Maps API Key is not configured.</p>
          <p className="text-sm">Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your .env.local file.</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="relative h-[70vh] w-full">
        <APIProvider apiKey={apiKey}>
            <Map
                defaultCenter={{ lat: 22.5, lng: 78.9 }}
                defaultZoom={5}
                mapId="pm-ajay-map"
                style={{ width: '100%', height: '100%', borderRadius: 'var(--radius)' }}
                gestureHandling={'greedy'}
                disableDefaultUI={true}
                onClick={() => setSelectedProject(null)}
            >
                {projects.map((project) => (
                <Marker 
                    key={project.id} 
                    position={project.position} 
                    title={project.name}
                    onClick={() => setSelectedProject(project)}
                />
                ))}
            </Map>
        </APIProvider>
        {selectedProject && (
            <Card className="absolute top-4 right-4 w-80 shadow-2xl">
                <CardHeader>
                    <CardTitle className="text-lg">{selectedProject.name}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Status: <Badge variant={selectedProject.status === 'Delayed' || selectedProject.status === 'At Risk' ? 'destructive' : 'default'}>{selectedProject.status}</Badge></p>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Lat: {selectedProject.position.lat.toFixed(4)}, Lng: {selectedProject.position.lng.toFixed(4)}
                    </p>
                </CardContent>
            </Card>
        )}
    </div>
  );
}
