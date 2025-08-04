// components/PageHero.jsx
import React from 'react';
import Link from 'next/link';

const PageHero = ({ 
  title = "Page Title",
  desc = "",
  breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Page", current: true }
  ],
  backgroundImage = "/images/breadcrumb.jpg"
}) => {
  return (
    <section 
      className="relative py-20 lg:py-32 overflow-hidden bg-cover bg-center bg-no-repeat" 
      style={{ backgroundImage: `url('${backgroundImage}')` }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white">
            {title}
          </h1>
          
          {/* Description (using desc prop) */}
          {desc && (
            <p className="text-lg md:text-xl lg:text-2xl mb-6 text-white opacity-90">
              {desc}
            </p>
          )}
          
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center space-x-2 text-sm md:text-base">
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={index}>
                {crumb.current ? (
                  <span className="text-gray-300">
                    {crumb.label}
                  </span>
                ) : (
                  <Link 
                    href={crumb.href} 
                    className="text-cyan-400 hover:opacity-80 transition-opacity"
                  >
                    {crumb.label}
                  </Link>
                )}
                {index < breadcrumbs.length - 1 && (
                  <span className="text-white opacity-50">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>
      </div>
      
    </section>
  );
};

export default PageHero;