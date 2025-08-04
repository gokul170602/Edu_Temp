// app/about/page.jsx
import PageHero from '../components/PageHero';
import AboutHero from '../components/about/AboutHero'
import MissionVision from '../components/about/MissionVision';
import StatsHighlight from '../components/about/StatsHighlight';
import TeamSection from '../components/about/TeamSection';

export const metadata = {
  title: 'About Us - Tuturn',
  description: 'Learn more about Tuturn - our mission, our vision, and the passionate team behind the platform.',
  keywords: 'about tuturn, tutoring team, education mission, online learning platform'
};

export default function AboutPage() {
  const aboutBreadcrumbs = [
    { label: "Home", href: "/", current: false },
    { label: "About", current: true }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <PageHero 
        title="About Us"
        desc="Learn more about our mission and vision"
        breadcrumbs={aboutBreadcrumbs}
        backgroundImage="/images/breadcrumb.jpg" // You can change this to another image if preferred
      />
      <AboutHero />
      {/* Mission & Vision Section */}
      <MissionVision />

      {/* Stats Highlight */}
      <StatsHighlight />

      {/* Team Section */}
      <TeamSection />
    </div>
  );
}
