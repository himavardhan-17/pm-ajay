import { StoryWeaverClient } from "@/components/public/story-weaver-client";
import { projects } from "@/lib/data";

export default function StoryWeaverPage() {
  const projectOptions = projects.map(p => ({ label: p.name, value: p.id }));

  return (
    <div className="container mx-auto py-8">
      <StoryWeaverClient projects={projects} />
    </div>
  );
}
