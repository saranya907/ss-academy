import { useEffect, useState, useRef } from 'react';
import { GraduationCap, Users, Award, BookOpen } from 'lucide-react';

const stats = [
  {
    icon: GraduationCap,
    value: 10,
    suffix: '+',
    label: 'Years of Excellence',
  },
  {
    icon: Users,
    value: 5000,
    suffix: '+',
    label: 'Students Mentored',
  },
  {
    icon: Award,
    value: 95,
    suffix: '%',
    label: 'Success Rate',
  },
  {
    icon: BookOpen,
    value: 50,
    suffix: '+',
    label: 'Expert Faculty',
  },
];

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCounts(
        stats.map((stat) => Math.round((stat.value * step) / steps))
      );

      if (step >= steps) {
        clearInterval(timer);
        setCounts(stats.map((stat) => stat.value));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary-foreground rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-primary-foreground rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`text-center group ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-primary-foreground/10 rounded-2xl mb-4 group-hover:bg-primary-foreground/20 transition-colors">
                <stat.icon className="w-7 h-7 md:w-8 md:h-8 text-gold" />
              </div>
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-2">
                {counts[index].toLocaleString()}
                {stat.suffix}
              </div>
              <div className="text-sm md:text-base text-primary-foreground/70 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
