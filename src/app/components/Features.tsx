// components/Features.tsx
import { Users, BookOpen, Award, Clock, Shield, Zap } from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconColor: string;
}

interface FeaturesProps {
  title?: string;
  subtitle?: string;
  features?: Feature[];
  backgroundColor?: 'white' | 'gray' | 'blue';
  columns?: 2 | 3 | 4;
}

const defaultFeatures: Feature[] = [
  {
    icon: <Users className="w-8 h-8" />,
    title: "Expert Tutors",
    description: "All our tutors are carefully vetted professionals with proven teaching experience and subject expertise.",
    iconColor: "text-blue-600 bg-blue-100"
  },
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: "Personalized Learning",
    description: "Get customized lesson plans and learning materials tailored to your specific needs and learning pace.",
    iconColor: "text-green-600 bg-green-100"
  },
  {
    icon: <Award className="w-8 h-8" />,
    title: "Proven Results",
    description: "Join thousands of students who have improved their grades and achieved their learning goals with our platform.",
    iconColor: "text-purple-600 bg-purple-100"
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "Flexible Scheduling",
    description: "Book lessons at your convenience with 24/7 availability and easy rescheduling options.",
    iconColor: "text-orange-600 bg-orange-100"
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Safe & Secure",
    description: "Your safety is our priority with secure payments, verified tutors, and monitored sessions.",
    iconColor: "text-red-600 bg-red-100"
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Instant Access",
    description: "Start learning immediately with instant tutor matching and quick session setup.",
    iconColor: "text-yellow-600 bg-yellow-100"
  }
];

export default function Features({
  title = "Why Choose Thinkostar?",
  subtitle = "We make online learning simple, effective, and accessible for everyone.",
  features = defaultFeatures.slice(0, 3),
  backgroundColor = 'gray',
  columns = 3
}: FeaturesProps) {
  const bgClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    blue: 'bg-blue-600 text-white'
  };

  const gridClasses = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4'
  };

  return (
    <section className={`py-20 ${bgClasses[backgroundColor]}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${backgroundColor === 'blue' ? 'text-white' : 'text-gray-900'}`}>
            {title}
          </h2>
          <p className={`text-xl max-w-2xl mx-auto ${backgroundColor === 'blue' ? 'text-blue-100' : 'text-gray-600'}`}>
            {subtitle}
          </p>
        </div>

        <div className={`grid ${gridClasses[columns]} gap-8`}>
          {features.map((feature, index) => (
            <div key={index} className={`${backgroundColor === 'blue' ? 'bg-white bg-opacity-10 backdrop-blur-sm' : 'card card-hover'} p-8 text-center`}>
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${backgroundColor === 'blue' ? 'bg-white bg-opacity-20' : feature.iconColor}`}>
                <span className={backgroundColor === 'blue' ? 'text-white' : feature.iconColor.split(' ')[0]}>
                  {feature.icon}
                </span>
              </div>
              <h3 className={`text-xl font-semibold mb-4 ${backgroundColor === 'blue' ? 'text-white' : 'text-gray-900'}`}>
                {feature.title}
              </h3>
              <p className={backgroundColor === 'blue' ? 'text-blue-100' : 'text-gray-600'}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}