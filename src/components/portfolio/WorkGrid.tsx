import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  size: 'small' | 'medium' | 'large';
}

const projects: Project[] = [
  {
    id: 1,
    title: 'AI Industry Application',
    category: 'Machine Learning',
    description: 'RWTH AACHEN Summer School project on AI applications',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    link: '#',
    size: 'large'
  },
  {
    id: 2,
    title: 'Django REST API',
    category: 'Backend',
    description: 'Scalable REST API with Django framework',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    link: '#',
    size: 'medium'
  },
  {
    id: 3,
    title: 'React Dashboard',
    category: 'Frontend',
    description: 'Modern admin panel with React & Tailwind',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    link: '#',
    size: 'medium'
  },
  {
    id: 4,
    title: 'ML Algorithm',
    category: 'AI/ML',
    description: 'Machine learning model implementation',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
    link: '#',
    size: 'small'
  },
  {
    id: 5,
    title: 'Flask Microservice',
    category: 'Backend',
    description: 'Lightweight microservice architecture',
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&q=80',
    link: '#',
    size: 'medium'
  },
  {
    id: 6,
    title: 'Data Analysis',
    category: 'Python',
    description: 'Data processing and visualization pipeline',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    link: '#',
    size: 'small'
  }
];

export default function WorkGrid() {
  const [visibleProjects, setVisibleProjects] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            projects.forEach((project, index) => {
              setTimeout(() => {
                setVisibleProjects((prev) => [...prev, project.id]);
              }, index * 100);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getGridClass = (size: string) => {
    switch (size) {
      case 'large':
        return 'col-span-2 row-span-2';
      case 'medium':
        return 'col-span-1 row-span-2';
      case 'small':
        return 'col-span-1 row-span-1';
      default:
        return 'col-span-1 row-span-1';
    }
  };

  return (
    <section id="work" ref={sectionRef} className="py-24 lg:py-32 noise-texture">
      <div className="container mx-auto px-6 lg:px-12">
        <h2 className="font-['Space_Grotesk'] font-bold text-5xl md:text-6xl lg:text-7xl mb-16">
          Selected Work
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.link}
              className={`group relative overflow-hidden border-4 border-[#0A0A0A] bg-white transition-all duration-200 hover:scale-[1.02] hard-shadow hover:hard-shadow-hover ${getGridClass(
                project.size
              )} ${
                visibleProjects.includes(project.id)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Image */}
              <div className="absolute inset-0">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent opacity-80" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                  <span className="inline-block font-['JetBrains_Mono'] text-xs uppercase tracking-wider text-[#00FF94] mb-2 px-3 py-1 border-2 border-[#00FF94] bg-[#0A0A0A]">
                    {project.category}
                  </span>
                  <h3 className="font-['Space_Grotesk'] font-bold text-2xl md:text-3xl text-[#F5F3EE] mb-2">
                    {project.title}
                  </h3>
                  <p className="font-['Manrope'] text-[#F5F3EE]/80 text-sm md:text-base mb-4">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2 text-[#00FF94] opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="font-['JetBrains_Mono'] text-sm">View Project</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
