// components/Stats.tsx
import { Star } from 'lucide-react';

interface StatItem {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface StatsProps {
  stats?: StatItem[];
  backgroundColor?: 'white' | 'gray' | 'blue';
  textColor?: 'dark' | 'light';
}

const defaultStats: StatItem[] = [
  {
    value: "10K+",
    label: "Qualified Tutors"
  },
  {
    value: "50K+",
    label: "Happy Students"
  },
  {
    value: "100+",
    label: "Subjects Covered"
  },
  {
    value: "4.9",
    label: "Average Rating",
    icon: <Star className="w-4 h-4 text-yellow-400 mr-1" />
  }
];

export default function Stats({
  stats = defaultStats,
  backgroundColor = 'white',
  textColor = 'dark'
}: StatsProps) {
  const bgClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    blue: 'bg-blue-600'
  };

  const textClasses = {
    dark: {
      value: 'text-blue-600',
      label: 'text-gray-600'
    },
    light: {
      value: 'text-white',
      label: 'text-blue-100'
    }
  };

  return (
    <section className={`py-16 ${bgClasses[backgroundColor]}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2">
              <div className={`text-3xl md:text-4xl font-bold ${textClasses[textColor].value}`}>
                {stat.value}
              </div>
              <div className={`${textClasses[textColor].label} flex items-center justify-center`}>
                {stat.icon}
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}