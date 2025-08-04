// app/how-it-works/page.tsx
import StepCard from './StepCard';
import PageHero from '../components/PageHero';

const steps = [
  {
    title: 'Register Your Account',
    description: 'Sign up with your email and verify your profile to get started.',
    icon: '/icons/register.png',
  },
  {
    title: 'Browse Courses',
    description: 'Explore various civil service and TNPSC courses tailored for you.',
    icon: '/icons/browse.png',
  },
  {
    title: 'Contact Expert Tutors',
    description: 'Connect with certified mentors to guide you through the process.',
    icon: '/icons/contact.png',
  },
  {
    title: 'Start Learning',
    description: 'Access lessons, track progress, and achieve your goals with ease.',
    icon: '/icons/learn.png',
  },
];

const howItWorksBreadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'How It Works', current: true }
];

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen">
      {/* Page Hero */}
      <PageHero 
        title="How It Works"
        desc="Simple steps to start your journey towards civil service success"
        breadcrumbs={howItWorksBreadcrumbs}
        backgroundImage="/images/breadcrumb.jpg"
      />

      {/* Steps Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get Started in 4 Easy Steps</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow these simple steps to begin your preparation for civil service examinations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {steps.map((step, i) => (
              <StepCard key={i} {...step} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of successful candidates who achieved their dreams with our guidance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Register Now
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Browse Courses
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}