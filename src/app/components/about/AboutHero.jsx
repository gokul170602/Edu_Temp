'use client'

export default function AboutHero() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left: Image */}
        <div className="w-full h-full">
          <img 
            src="/images/about-thinkostar.jpg" 
            alt="About Thinkostar" 
            className="rounded-2xl shadow-lg object-cover w-full h-auto"
          />
        </div>

        {/* Right: Content */}
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Thinkostar</h2>
          <p className="text-gray-600 text-lg mb-6">
            Thinkostar is on a mission to make personalized education available to everyone, everywhere. We connect students with expert tutors who inspire, challenge, and guide them to success—across subjects, levels, and locations.
          </p>
          <p className="text-gray-600 text-lg">
            Our vision is simple: empower learners through accessible technology and passionate teaching. Whether you’re preparing for exams or learning something new, Thinkostar is your trusted online tutor partner.
          </p>
        </div>
      </div>
    </section>
  );
}
