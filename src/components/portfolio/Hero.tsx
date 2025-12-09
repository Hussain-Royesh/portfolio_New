import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const roles = ['Software Engineer', 'Python Developer', 'AI Specialist'];
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Dot Grid Background */}
      <div className="absolute inset-0 dot-grid pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-5xl">
          {/* Name - Staggered entrance */}
          <h1 
            className={`font-['Space_Grotesk'] font-bold text-[72px] md:text-[96px] lg:text-[120px] leading-none mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0ms' }}
          >
            Muhammad Hussain Royesh
          </h1>

          {/* Role Descriptor - Animated */}
          <div 
            className={`mb-12 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '150ms' }}
          >
            <p className="font-['Manrope'] text-2xl md:text-3xl text-[#0A0A0A]/70 mb-2">
              I'm a
            </p>
            <div className="relative h-16 overflow-hidden">
              {roles.map((role, index) => (
                <p
                  key={role}
                  className={`font-['Space_Grotesk'] font-bold text-3xl md:text-4xl absolute transition-all duration-500 ${
                    index === currentRole
                      ? 'opacity-100 translate-y-0'
                      : index < currentRole
                      ? 'opacity-0 -translate-y-full'
                      : 'opacity-0 translate-y-full'
                  }`}
                >
                  {role}
                </p>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <button
            className={`group relative bg-[#0A0A0A] text-[#F5F3EE] px-8 py-4 border-4 border-[#0A0A0A] font-['Space_Grotesk'] font-bold text-lg hard-shadow hover:hard-shadow-hover bounce-out active:scale-[0.98] transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="flex items-center gap-3">
              View My Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          {/* Scroll Indicator */}
          <div 
            className={`absolute bottom-12 left-6 lg:left-12 transition-all duration-700 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionDelay: '450ms' }}
          >
            <div className="flex flex-col items-center gap-2">
              <span className="font-['JetBrains_Mono'] text-xs uppercase tracking-wider rotate-90 origin-center">
                Scroll
              </span>
              <div className="w-[2px] h-16 bg-[#0A0A0A] animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
