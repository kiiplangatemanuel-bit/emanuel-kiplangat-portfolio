import PortfolioHome from "@/components/portfolio-home";
import { getPortfolioData } from "@/lib/data";

export const revalidate = 0;

export default async function HomePage() {
  const { profile, projects, skills, education } = await getPortfolioData();
  return <PortfolioHome profile={profile} projects={projects} skills={skills} education={education} />;
}
