import { ArrowRight, BookOpen, Users, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-foreground rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-foreground rounded-full blur-3xl opacity-20" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-32 left-[10%] animate-float hidden md:block">
        <div className="w-16 h-16 bg-gold/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
          <BookOpen className="w-8 h-8 text-gold" />
        </div>
      </div>
      <div className="absolute bottom-32 right-[15%] animate-float hidden md:block" style={{ animationDelay: '1s' }}>
        <div className="w-14 h-14 bg-primary-foreground/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
          <Trophy className="w-7 h-7 text-primary-foreground" />
        </div>
      </div>
      <div className="absolute top-1/2 right-[8%] animate-float hidden lg:block" style={{ animationDelay: '2s' }}>
        <div className="w-12 h-12 bg-primary-foreground/10 rounded-lg flex items-center justify-center backdrop-blur-sm">
          <Users className="w-6 h-6 text-primary-foreground" />
        </div>
      </div>

      <div className="container mx-auto px-4 pt-20 pb-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse-soft" />
            <span className="text-primary-foreground/90 text-sm font-medium">
              Admissions Open for 2024-25
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Empowering Students for{' '}
            <span className="relative">
              <span className="text-gold">Academic Excellence</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M2 10C50 4 150 2 298 8" stroke="hsl(45 93% 47%)" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
              </svg>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl md:text-2xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Premier coaching institute for 10th & 12th standard students. 
            Expert faculty, proven results, and personalized attention.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button
              size="lg"
              onClick={() => scrollToSection('#contact')}
              className="bg-gold hover:bg-gold/90 text-foreground font-semibold text-lg px-8 py-6 shadow-medium hover:shadow-glow transition-all group"
            >
              Enroll Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('#courses')}
              className="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 font-semibold text-lg px-8 py-6 backdrop-blur-sm"
            >
              Explore Courses
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-foreground">10+</div>
              <div className="text-xs sm:text-sm text-primary-foreground/70">Years Experience</div>
            </div>
            <div className="text-center border-x border-primary-foreground/20">
              <div className="text-2xl sm:text-3xl font-bold text-primary-foreground">5000+</div>
              <div className="text-xs sm:text-sm text-primary-foreground/70">Students Taught</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary-foreground">95%</div>
              <div className="text-xs sm:text-sm text-primary-foreground/70">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
