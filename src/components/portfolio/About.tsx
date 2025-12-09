import { useEffect, useRef, useState } from 'react';

const skills = [
  'Python', 'Django', 'Flask', 'REST API', 'React',
  'Tailwind CSS', 'HTML', 'Machine Learning', 'AI Algorithms', 'TypeScript'
];

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Profile Image Card */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative border-4 border-[#0A0A0A] bg-white hard-shadow overflow-hidden aspect-square lg:ml-12">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Muhammad Hussain Royesh"
                className="w-full h-full object-cover"
              />
              {/* Accent Corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#00FF94] -translate-y-4 translate-x-4" />
            </div>
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
            style={{ transitionDelay: '150ms' }}
          >
            <h2 className="font-['Space_Grotesk'] font-bold text-5xl md:text-6xl mb-8">
              About Me
            </h2>
            
            <div className="space-y-6 mb-10">
              <p className="font-['Manrope'] text-lg md:text-xl text-[#0A0A0A]/80 leading-relaxed">
                I'm a Software Engineer specializing in Python development with Django 
                and Flask frameworks, REST APIs, and modern frontend technologies. 
                I have strong expertise in AI algorithms, machine learning, and 
                artificial intelligence applications.
              </p>
              
              <p className="font-['Manrope'] text-lg md:text-xl text-[#0A0A0A]/80 leading-relaxed">
                Master's degree in Software Engineering from Nankai University (2022-2024) 
                and Bachelor's in Computer Engineering from Kabul Polytechnic University 
                (2016-2019). Attended RWTH AACHEN Summer School on AI in Industry Applications 
                (2023). Fluent in English (TOEFL certified), currently studying for C1 German 
                exam (B2 passed). Ready for relocation within Germany.
              </p>
            </div>

            {/* Skills */}
            <div>
              <h3 className="font-['Space_Grotesk'] font-bold text-2xl mb-6">
                Skills & Tools
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <span
                    key={skill}
                    className={`group relative font-['JetBrains_Mono'] text-sm px-4 py-2 border-2 border-[#0A0A0A] bg-[#F5F3EE] hover:border-[#00FF94] hover:shadow-[0_0_20px_rgba(0,255,148,0.3)] transition-all duration-300 cursor-default ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${300 + index * 50}ms` }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t-4 border-[#0A0A0A]">
              <div>
                <div className="font-['Space_Grotesk'] font-bold text-4xl text-[#00FF94] mb-2">
                  M.Sc
                </div>
                <div className="font-['JetBrains_Mono'] text-xs uppercase tracking-wider">
                  Software Eng
                </div>
              </div>
              <div>
                <div className="font-['Space_Grotesk'] font-bold text-4xl text-[#00FF94] mb-2">
                  B2+
                </div>
                <div className="font-['JetBrains_Mono'] text-xs uppercase tracking-wider">
                  German
                </div>
              </div>
              <div>
                <div className="font-['Space_Grotesk'] font-bold text-4xl text-[#00FF94] mb-2">
                  AI/ML
                </div>
                <div className="font-['JetBrains_Mono'] text-xs uppercase tracking-wider">
                  Specialist
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
