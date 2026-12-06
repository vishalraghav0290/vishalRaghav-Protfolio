import ProjectStudy, { studyMetadata } from "@/components/ProjectStudy";
import { caseStudies } from "@/lib/projects";

const project = caseStudies.find(item => item.slug === "crossflow")!;
export const metadata = studyMetadata(project);

export default function Page() {
  return <ProjectStudy project={project} />;
}
