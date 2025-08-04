'use client'
export default function StatsHighlight() {
  const stats = [
    { label: 'Tutors Worldwide', value: '10K+' },
    { label: 'Students Empowered', value: '50K+' },
    { label: 'Subjects Offered', value: '100+' },
    { label: 'Average Rating', value: '4.9/5' },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 text-center gap-8">
          {stats.map((s, i) => (
            <div key={i}>
              <div className="text-3xl font-bold text-blue-600">{s.value}</div>
              <div className="text-gray-600">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
