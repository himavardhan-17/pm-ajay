import { ProjectDetailsClient } from "@/components/agency/project-details-client";
import { projects, projectMilestones } from "@/lib/data";

export default function ProjectDetailsPage({ params }: { params: { projectId: string } }) {
  const project = projects.find((p) => p.id === params.projectId);
  const milestones = projectMilestones.filter((m) => m.projectId === params.projectId);

  if (!project) {
    return <div>Project not found.</div>;
  }

  return (
    <ProjectDetailsClient project={project} milestones={milestones} />
  );
}
