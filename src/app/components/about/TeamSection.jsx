'use client'
export default function TeamSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">Meet Our Team</h2>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-12">
          Passionate educators, developers, and creators driven by one goal: revolutionizing education through innovation and dedication.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-md">
              <div className="w-24 h-24 mx-auto rounded-full bg-blue-200" />
              <h3 className="mt-4 font-semibold text-gray-900">Member {i}</h3>
              <p className="text-sm text-gray-500">Position</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
