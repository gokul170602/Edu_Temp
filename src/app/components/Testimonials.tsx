// components/Testimonials.tsx
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  content: string;
  subject?: string;
}

interface TestimonialsProps {
  title?: string;
  subtitle?: string;
  testimonials?: Testimonial[];
  backgroundColor?: 'white' | 'gray' | 'blue';
  showQuotes?: boolean;
  columns?: 1 | 2 | 3;
}

const defaultTestimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "High School Student",
    avatar: "SJ",
    rating: 5,
    content: "My math tutor helped me improve my grades from C to A+ in just 3 months. The personalized approach really made a difference!",
    subject: "Mathematics"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "College Student",
    avatar: "MC",
    rating: 5,
    content: "Learning programming through Thinkostar was amazing. My tutor was patient and explained complex concepts in simple terms.",
    subject: "Programming"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Working Professional",
    avatar: "ER",
    rating: 5,
    content: "I needed to improve my English for work. The flexible scheduling and quality of teaching exceeded my expectations.",
    subject: "English"
  },
  {
    id: 4,
    name: "David Kim",
    role: "Parent",
    avatar: "DK",
    rating: 5,
    content: "My daughter's confidence in science has grown tremendously. The tutor makes learning fun and engaging.",
    subject: "Science"
  },
  {
    id: 5,
    name: "Lisa Thompson",
    role: "Graduate Student",
    avatar: "LT",
    rating: 5,
    content: "Preparing for my entrance exams was stressful, but my tutor's guidance and support made all the difference.",
    subject: "Test Prep"
  },
  {
    id: 6,
    name: "Robert Wilson",
    role: "Adult Learner",
    avatar: "RW",
    rating: 5,
    content: "Never thought I could learn a new language at 45, but my Spanish tutor proved me wrong. ¡Gracias!",
    subject: "Spanish"
  }
];

export default function Testimonials({
  title = "What Our Students Say",
  subtitle = "Don't just take our word for it - hear from students who have transformed their learning journey with us.",
  testimonials = defaultTestimonials.slice(0, 3),
  backgroundColor = 'gray',
  showQuotes = true,
  columns = 3
}: TestimonialsProps) {
  const bgClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    blue: 'bg-blue-600'
  };

  const gridClasses = {
    1: 'max-w-2xl mx-auto',
    2: 'grid md:grid-cols-2 gap-8',
    3: 'grid md:grid-cols-2 lg:grid-cols-3 gap-8'
  };

  const textColor = backgroundColor === 'blue' ? 'text-white' : 'text-gray-900';
  const subtitleColor = backgroundColor === 'blue' ? 'text-blue-100' : 'text-gray-600';

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating 
            ? 'text-yellow-400 fill-current' 
            : backgroundColor === 'blue' 
              ? 'text-blue-300' 
              : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className={`py-10 ${bgClasses[backgroundColor]}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${textColor}`}>
            {title}
          </h2>
          <p className={`text-xl max-w-3xl mx-auto ${subtitleColor}`}>
            {subtitle}
          </p>
        </div>

        <div className={columns === 1 ? gridClasses[1] : gridClasses[columns]}>
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className={`
                relative p-8 rounded-xl
                ${backgroundColor === 'blue' 
                  ? 'bg-white bg-opacity-10 backdrop-blur-sm border border-white border-opacity-20' 
                  : 'bg-white shadow-lg hover:shadow-xl transition-shadow duration-300'
                }
              `}
            >
              {showQuotes && (
                <Quote className={`w-8 h-8 mb-4 ${backgroundColor === 'blue' ? 'text-blue-200' : 'text-blue-600'} opacity-50`} />
              )}
              
              <div className="flex mb-4">
                {renderStars(testimonial.rating)}
              </div>

              <blockquote className={`text-lg leading-relaxed mb-6 ${backgroundColor === 'blue' ? 'text-blue-50' : 'text-gray-700'}`}>
                "{testimonial.content}"
              </blockquote>

              <div className="flex items-center">
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center font-semibold text-white mr-4
                  ${backgroundColor === 'blue' ? 'bg-white bg-opacity-20' : 'bg-blue-600'}
                `}>
                  {testimonial.avatar}
                </div>
                <div>
                  <div className={`font-semibold ${backgroundColor === 'blue' ? 'text-white' : 'text-gray-900'}`}>
                    {testimonial.name}
                  </div>
                  <div className={`text-sm ${backgroundColor === 'blue' ? 'text-blue-200' : 'text-gray-600'}`}>
                    {testimonial.role}
                    {testimonial.subject && (
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs ${backgroundColor === 'blue' ? 'bg-white bg-opacity-20' : 'bg-blue-100 text-blue-800'}`}>
                        {testimonial.subject}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-16 text-center">
          <div className={`text-sm font-medium mb-4 ${backgroundColor === 'blue' ? 'text-blue-200' : 'text-gray-600'}`}>
            Trusted by students worldwide
          </div>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className={`text-2xl font-bold ${backgroundColor === 'blue' ? 'text-white' : 'text-gray-400'}`}>
              4.9/5
            </div>
            <div className={`text-sm ${backgroundColor === 'blue' ? 'text-blue-200' : 'text-gray-500'}`}>
              Average rating from 10,000+ reviews
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}