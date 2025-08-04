// components/CallToAction.tsx
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle } from 'lucide-react';

interface CTAProps {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  benefits?: string[];
  backgroundColor?: 'blue' | 'gradient' | 'gray' | 'white';
  style?: 'centered' | 'split';
  imageSrc?: string;
  imageAlt?: string;
}

const defaultBenefits = [
  "Access to 10,000+ qualified tutors",
  "Personalized learning experience",
  "Flexible scheduling options",
  "Secure payment system"
];

export default function CallToAction({
  title = "Ready to Start Learning?",
  description = "Join thousands of students who are already achieving their goals with our expert tutors.",
  primaryButtonText = "Get Started Today",
  primaryButtonLink = "/signup",
  secondaryButtonText,
  secondaryButtonLink,
  benefits = defaultBenefits,
  backgroundColor = 'blue',
  style = 'centered',
  imageSrc = "/cta-image.jpg",
  imageAlt = "Students learning online"
}: CTAProps) {
  const bgClasses = {
    blue: 'bg-blue-600 text-white',
    gradient: 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white',
    gray: 'bg-gray-100 text-gray-900',
    white: 'bg-white text-gray-900 border border-gray-200'
  };

  const isLight = backgroundColor === 'gray' || backgroundColor === 'white';

  if (style === 'split') {
    return (
      <section className={`py-20 ${bgClasses[backgroundColor]}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {title}
              </h2>
              <p className={`text-lg md:text-xl mb-8 ${isLight ? 'text-gray-600' : 'text-blue-100'}`}>
                {description}
              </p>
              
              {/* Benefits List */}
              <ul className="space-y-3 mb-8">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className={`w-5 h-5 mr-3 ${isLight ? 'text-green-600' : 'text-green-400'}`} />
                    <span className={isLight ? 'text-gray-700' : 'text-blue-100'}>
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href={primaryButtonLink} 
                  className={`
                    inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-200 group
                    ${isLight 
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl' 
                      : 'bg-white text-blue-600 hover:bg-gray-100 shadow-lg hover:shadow-xl'
                    }
                  `}
                >
                  {primaryButtonText}
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                
                {secondaryButtonText && secondaryButtonLink && (
                  <Link 
                    href={secondaryButtonLink} 
                    className={`
                      inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg border-2 transition-all duration-200
                      ${isLight 
                        ? 'border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white' 
                        : 'border-white text-white hover:bg-white hover:text-blue-600'
                      }
                    `}
                  >
                    {secondaryButtonText}
                  </Link>
                )}
              </div>
            </div>

            {/* Right side - Image */}
            <div className="relative">
              <div className="relative w-full h-80 lg:h-96 rounded-2xl overflow-hidden">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  className="object-cover"
                />
                {/* Optional overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                
                {/* Optional floating stats card */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className={`
                    p-4 rounded-xl backdrop-blur-sm
                    ${isLight 
                      ? 'bg-white/90 border border-gray-200/50' 
                      : 'bg-white/10 border border-white/20'
                    }
                  `}>
                    <div className="text-center">
                      <div className={`text-2xl font-bold mb-1 ${isLight ? 'text-gray-900' : 'text-white'}`}>
                        50,000+
                      </div>
                      <div className={`text-sm ${isLight ? 'text-gray-600' : 'text-white/90'}`}>
                        Students Already Learning
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Centered style (default)
  return (
    <section className={`py-20 ${bgClasses[backgroundColor]}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          {title}
        </h2>
        <p className={`text-lg md:text-xl mb-8 ${isLight ? 'text-gray-600' : 'text-blue-100'}`}>
          {description}
        </p>
        
        {/* Benefits */}
        {benefits.length > 0 && (
          <div className="grid md:grid-cols-2 gap-4 mb-8 text-left max-w-2xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center">
                <CheckCircle className={`w-5 h-5 mr-3 ${isLight ? 'text-green-600' : 'text-green-400'}`} />
                <span className={`text-sm md:text-base ${isLight ? 'text-gray-700' : 'text-blue-100'}`}>
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href={primaryButtonLink} 
            className={`
              inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-200 group
              ${isLight 
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl' 
                : 'bg-white text-blue-600 hover:bg-gray-100 shadow-lg hover:shadow-xl'
              }
            `}
          >
            {primaryButtonText}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          {secondaryButtonText && secondaryButtonLink && (
            <Link 
              href={secondaryButtonLink} 
              className={`
                inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-lg border-2 transition-all duration-200
                ${isLight 
                  ? 'border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white' 
                  : 'border-white text-white hover:bg-white hover:text-blue-600'
                }
              `}
            >
              {secondaryButtonText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}