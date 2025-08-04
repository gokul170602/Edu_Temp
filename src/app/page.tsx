// app/page.tsx
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import PopularSubjects from './components/PopularSubjects';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero/>

      {/* Stats Section */}
      <Stats  />

      {/* Features Section */}
      <Features/>

      {/* Popular Subjects */}
      <PopularSubjects/>

      {/* Testimonials */}  
      <Testimonials/>

      {/* How It Works Section */}
      <CallToAction/>
    </div>
  );
}