import { useEffect, useRef, useState } from 'react';
import { Mail, Github, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

const socialLinks = [
  { name: 'GitHub', icon: Github, url: 'https://github.com', color: '#00FF94' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com', color: '#00FF94' },
  { name: 'Twitter', icon: Twitter, url: 'https://twitter.com', color: '#00FF94' },
];

export default function Contact() {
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
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-[#0A0A0A] text-[#F5F3EE] overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 dot-grid opacity-20" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl">
          {/* Heading */}
          <div
            className={`mb-16 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="font-['Space_Grotesk'] font-bold text-6xl md:text-7xl lg:text-8xl mb-6">
              Let's Create
              <br />
              Something Great
            </h2>
            <p className="font-['Manrope'] text-xl md:text-2xl text-[#F5F3EE]/70 max-w-2xl">
              I'm always open to discussing new projects, creative ideas, or 
              opportunities to be part of your vision.
            </p>
          </div>

          {/* Email CTA */}
          <div
            className={`mb-16 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '150ms' }}
          >
            <a
              href="mailto:royesh.hussain@gmail.com"
              className="group inline-flex items-center gap-4 bg-[#00FF94] text-[#0A0A0A] px-8 py-5 border-4 border-[#00FF94] font-['Space_Grotesk'] font-bold text-xl hover:shadow-[12px_12px_0_0_#00FF94] transition-all duration-200 active:scale-[0.98]"
              style={{ boxShadow: '8px 8px 0 0 #00FF94' }}
            >
              <Mail className="w-6 h-6" />
              <span>royesh.hussain@gmail.com</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          {/* Social Links */}
          <div
            className={`mb-20 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '300ms' }}
          >
            <h3 className="font-['JetBrains_Mono'] text-sm uppercase tracking-wider mb-6 text-[#F5F3EE]/60">
              Connect With Me
            </h3>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center gap-3 px-6 py-3 border-2 border-[#F5F3EE] hover:border-[#00FF94] hover:shadow-[4px_4px_0_0_#00FF94] transition-all duration-200 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${450 + index * 100}ms` }}
                  >
                    <Icon className="w-5 h-5 group-hover:text-[#00FF94] transition-colors" />
                    <span className="font-['JetBrains_Mono'] text-sm group-hover:text-[#00FF94] transition-colors">
                      {social.name}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div
            className={`pt-12 border-t-2 border-[#F5F3EE]/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <div>
              <p className="font-['JetBrains_Mono'] text-sm text-[#F5F3EE]/60">
                © 2024 Muhammad Hussain Royesh. All rights reserved.
              </p>
            </div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center gap-2 font-['JetBrains_Mono'] text-sm text-[#F5F3EE] hover:text-[#00FF94] transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
