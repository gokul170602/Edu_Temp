// components/Hero.tsx
import Image from 'next/image';
import { Search, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center">
      {/* Background Image */}
      <Image
        src="/images/hero-bg.png"
        alt="Hero background"
        fill
        className="object-cover"
        priority
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0" />
      
      {/* Content */}
      <div className="relative z-10  px-6">
        <div>
          

          {/* Main Heading */}
          <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Find The Best Online Courses
            <br />
            & Learn With Us
          </h1>

          

          {/* Subtitle */}
          <p className="text-white/90 text-lg md:text-xl max-w-2xl">
            Leading Companies Use The Same Courses To Help
            <br />
            Employees Keep Their Skills Fresh.
          </p>
        </div>
      </div>
    </section>
  );
}