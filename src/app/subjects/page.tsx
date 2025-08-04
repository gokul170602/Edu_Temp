// app/subjects/page.tsx
import SubjectCard from './SubjectCard';
import PageHero from '../components/PageHero';

const subjects = [
  {
    title: 'All India Services',
    description: 'Civil Services',
    image: '/subjects/ais.jpg',
    link: '/subjects/ais',
  },
  {
    title: 'Central Civil Services',
    description: 'Civil Services',
    image: '/subjects/central.jpg',
    link: '/subjects/central',
  },
  {
    title: 'Group I Services',
    description: 'Tamil Nadu Public Service Commission',
    image: '/subjects/group1.jpg',
    link: '/subjects/group1',
  },
  {
    title: 'Group II Services',
    description: 'Tamil Nadu Public Service Commission',
    image: '/subjects/group2.jpg',
    link: '/subjects/group2',
  },
  {
    title: 'Group III Services',
    description: 'Tamil Nadu Public Service Commission',
    image: '/subjects/group3.jpg',
    link: '/subjects/group3',
  },
  {
    title: 'Group IV Services',
    description: 'Tamil Nadu Public Service Commission',
    image: '/subjects/group4.jpg',
    link: '/subjects/group4',
  },
];

const subjectsBreadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Courses', current: true }
];

export default function SubjectsPage() {
  return (
    <main className="min-h-screen">
      {/* Page Hero */}
      <PageHero 
        title="Our Courses"
        desc="Comprehensive courses designed to help you achieve your career goals in civil services"
        breadcrumbs={subjectsBreadcrumbs}
        backgroundImage="/images/breadcrumb.jpg"
      />

      {/* Courses Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Path</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Select from our specialized courses tailored for different civil service examinations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {subjects.map((subject) => (
              <SubjectCard key={subject.title} {...subject} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}