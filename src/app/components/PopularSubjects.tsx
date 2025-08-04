// components/PopularSubjects.tsx
import Link from 'next/link';
import { BookOpen, Calculator, Code, Palette, Music, Globe } from 'lucide-react';

interface Subject {
  name: string;
  slug: string;
  icon?: React.ReactNode;
  tutorCount?: number;
  color?: string;
}

interface PopularSubjectsProps {
  title?: string;
  subtitle?: string;
  subjects?: Subject[];
  showIcons?: boolean;
  showTutorCount?: boolean;
  viewAllLink?: string;
  backgroundColor?: 'white' | 'gray' | 'blue';
}

const defaultSubjects: Subject[] = [
  {
    name: 'Mathematics',
    slug: 'mathematics',
    icon: <Calculator className="w-5 h-5" />,
    tutorCount: 1250,
    color: 'hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600'
  },
  {
    name: 'English',
    slug: 'english',
    icon: <BookOpen className="w-5 h-5" />,
    tutorCount: 980,
    color: 'hover:bg-green-50 hover:border-green-200 hover:text-green-600'
  },
  {
    name: 'Science',
    slug: 'science',
    icon: <Globe className="w-5 h-5" />,
    tutorCount: 750,
    color: 'hover:bg-purple-50 hover:border-purple-200 hover:text-purple-600'
  },
  {
    name: 'Programming',
    slug: 'programming',
    icon: <Code className="w-5 h-5" />,
    tutorCount: 650,
    color: 'hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600'
  },
  {
    name: 'Art & Design',
    slug: 'art-design',
    icon: <Palette className="w-5 h-5" />,
    tutorCount: 420,
    color: 'hover:bg-pink-50 hover:border-pink-200 hover:text-pink-600'
  },
  {
    name: 'Music',
    slug: 'music',
    icon: <Music className="w-5 h-5" />,
    tutorCount: 380,
    color: 'hover:bg-yellow-50 hover:border-yellow-200 hover:text-yellow-600'
  },
  {
    name: 'Languages',
    slug: 'languages',
    tutorCount: 920
  },
  {
    name: 'History',
    slug: 'history',
    tutorCount: 310
  },
  {
    name: 'Business',
    slug: 'business',
    tutorCount: 280
  },
  {
    name: 'SAT Prep',
    slug: 'sat-prep',
    tutorCount: 195
  },
  {
    name: 'Chemistry',
    slug: 'chemistry',
    tutorCount: 450
  },
  {
    name: 'Physics',
    slug: 'physics',
    tutorCount: 380
  }
];

export default function PopularSubjects({
  title = "Popular Subjects",
  subtitle = "Discover tutors for the most in-demand subjects and skills.",
  subjects = defaultSubjects,
  showIcons = true,
  showTutorCount = true,
  viewAllLink = "/subjects",
  backgroundColor = 'white'
}: PopularSubjectsProps) {
  const bgClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    blue: 'bg-blue-600'
  };

  const textColor = backgroundColor === 'blue' ? 'text-white' : 'text-gray-900';
  const subtitleColor = backgroundColor === 'blue' ? 'text-blue-100' : 'text-gray-600';

  return (
    <section className={`py-20 ${bgClasses[backgroundColor]}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${textColor}`}>
            {title}
          </h2>
          <p className={`text-xl max-w-2xl mx-auto ${subtitleColor}`}>
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {subjects.map((subject) => (
            <Link
              key={subject.slug}
              href={`/subjects/${subject.slug}`}
              className={`
                ${backgroundColor === 'blue' ? 'bg-white bg-opacity-10 backdrop-blur-sm text-white hover:bg-opacity-20' : 'card card-hover'}
                p-4 text-center transition-all duration-200 group
                ${subject.color || 'hover:bg-blue-50 hover:border-blue-200'}
              `}
            >
              {showIcons && subject.icon && (
                <div className="flex justify-center mb-3">
                  <div className={`p-2 rounded-lg ${backgroundColor === 'blue' ? 'bg-white bg-opacity-20' : 'bg-gray-100 group-hover:bg-current group-hover:bg-opacity-10'}`}>
                    {subject.icon}
                  </div>
                </div>
              )}
              <div className={`font-semibold mb-1 ${backgroundColor === 'blue' ? 'text-white' : 'text-gray-900'}`}>
                {subject.name}
              </div>
              {showTutorCount && subject.tutorCount && (
                <div className={`text-sm ${backgroundColor === 'blue' ? 'text-blue-100' : 'text-gray-500'}`}>
                  {subject.tutorCount.toLocaleString()} tutors
                </div>
              )}
            </Link>
          ))}
        </div>

        {viewAllLink && (
          <div className="text-center mt-12">
            <Link
              href={viewAllLink}
              className={`
                inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg
                ${backgroundColor === 'blue' 
                  ? 'bg-white text-blue-600 hover:bg-gray-100' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
                }
                transition-colors duration-200
              `}
            >
              View All Subjects
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}