'use client'
export default function MissionVision() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-bold mb-4 text-blue-700">Our Mission</h2>
          <p className="text-gray-600 text-lg">
            To simplify access to quality education by connecting students with certified tutors through a flexible, secure, and effective platform.
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4 text-indigo-700">Our Vision</h2>
          <p className="text-gray-600 text-lg">
            We envision a world where personalized learning is accessible to all, fostering lifelong growth and academic excellence.
          </p>
        </div>
      </div>
    </section>
  );
}
