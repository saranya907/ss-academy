import { 
  GraduationCap, 
  Users, 
  Clock, 
  Award, 
  BookOpen, 
  HeartHandshake 
} from 'lucide-react';

const features = [
  {
    icon: GraduationCap,
    title: 'Qualified Teachers',
    description: 'Our faculty comprises experienced educators with proven track records in board exam coaching.',
  },
  {
    icon: Users,
    title: 'Personal Attention',
    description: 'Small batch sizes ensure every student receives individual attention and guidance.',
  },
  {
    icon: Clock,
    title: 'Flexible Timings',
    description: 'Multiple batch options to accommodate different schedules and learning preferences.',
  },
  {
    icon: Award,
    title: 'Proven Results',
    description: '95% of our students consistently score above 90% in their board examinations.',
  },
  {
    icon: BookOpen,
    title: 'Study Materials',
    description: 'Comprehensive study materials, notes, and practice papers designed by experts.',
  },
  {
    icon: HeartHandshake,
    title: 'Doubt Support',
    description: 'Dedicated doubt-clearing sessions and one-on-one support when needed.',
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-primary rounded-full" />
            <span className="text-primary text-sm font-semibold">Why Choose Us</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            What Makes Us{' '}
            <span className="text-primary">Different</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We combine traditional teaching values with modern methodologies to create 
            an environment where students thrive and achieve their full potential.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-card p-6 md:p-8 rounded-2xl shadow-soft hover:shadow-medium transition-all border border-border hover:border-primary/30 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative Number */}
              <div className="absolute top-6 right-6 text-6xl font-bold text-muted/30 font-serif">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-primary/5 p-6 rounded-2xl">
            <div className="text-center sm:text-left">
              <p className="text-lg font-medium text-foreground">Ready to start your journey?</p>
              <p className="text-muted-foreground">Join thousands of successful students today.</p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-colors shadow-soft hover:shadow-medium"
            >
              Contact Us Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
