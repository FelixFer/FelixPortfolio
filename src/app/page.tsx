import PortfolioShell from '@/layout/PortfolioShell';
import Description from '@/features/about/Description';
import ExperienceSection from '@/features/experience/ExperienceSection';
import ProjectsSection from '@/features/projects/ProjectsSection';
import OrganizationsSection from '@/features/organizations/OrganizationsSection';

export default function Home() {
  return (
    <PortfolioShell>
      <section id="about" aria-labelledby="about-heading" className="scroll-mt-20">
        <div className="section-nav">
          <h2
            id="about-heading"
            className="text-sm font-bold uppercase tracking-widest text-slate-200"
          >
            About
          </h2>
        </div>
        <div className="lg:px-5">
          <Description />
        </div>
      </section>

      <ExperienceSection />
      <ProjectsSection />
      <OrganizationsSection />
    </PortfolioShell>
  );
}
