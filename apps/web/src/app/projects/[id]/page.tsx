import { Metadata } from 'next';
import { ProjectDetail } from '@/components/projects/ProjectDetails';
import { RelatedProjects } from '@/components/projects/RelatedProjects';

// Define the correct type for params - it should be a Promise
interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

// For generateMetadata, params is also a Promise
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  // Await the params
  const { id } = await params;
  
  // You could fetch project data here based on id
  const projectTitles: Record<string, string> = {
    '1': 'Juba International Airport Terminal',
    '2': 'UNMISS Headquarters Renovation',
    '3': 'Nile Commercial Complex',
    '4': 'Juba Teaching Hospital Extension',
  };

  const title = projectTitles[id] || 'Project Details';

  return {
    title: `${title} | Building Future Construction`,
    description: `View details of our ${title.toLowerCase()} project.`,
  };
}

// For the page component, params is also a Promise
export default async function ProjectPage({ params }: PageProps) {
  // Await the params to get the id
  const { id } = await params;

  return (
    <>
      <ProjectDetail projectId={id} />
      <RelatedProjects currentProjectId={id} />
    </>
  );
}