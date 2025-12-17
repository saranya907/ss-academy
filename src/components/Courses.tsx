import { 
  Calculator, 
  FlaskConical, 
  BookText, 
  Globe2, 
  Atom, 
  Languages,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const subjects = [
  { icon: Calculator, name: 'Mathematics', color: 'bg-blue-500/10 text-blue-600' },
  { icon: FlaskConical, name: 'Chemistry', color: 'bg-green-500/10 text-green-600' },
  { icon: Atom, name: 'Physics', color: 'bg-purple-500/10 text-purple-600' },
  { icon: BookText, name: 'English', color: 'bg-orange-500/10 text-orange-600' },
  { icon: Globe2, name: 'Social Studies', color: 'bg-teal-500/10 text-teal-600' },
  { icon: Languages, name: 'Hindi', color: 'bg-red-500/10 text-red-600' },
];

const courses = [
  {
    title: '10th Standard',
    subtitle: 'CBSE / State Board',
    description: 'Comprehensive coaching for all subjects with focus on board exam preparation and competitive exam foundation.',
    features: [
      'All Core Subjects Coverage',
      'Board Exam Preparation',
      'Weekly Tests & Mock Exams',
      'NTSE & Olympiad Coaching',
    ],
    popular: false,
  },
  {
    title: '12th Standard',
    subtitle: 'Science Stream',
    description: 'Expert coaching for PCM/PCB with intensive preparation for JEE, NEET, and other competitive exams.',
    features: [
      'Physics, Chemistry, Maths/Bio',
      'JEE/NEET Foundation',
      'Regular Practice Tests',
      'Career Counseling Sessions',
    ],
    popular: true,
  },
];

const Courses = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="courses" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-primary rounded-full" />
            <span className="text-primary text-sm font-semibold">Our Courses</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
            Programs Designed for{' '}
            <span className="text-primary">Success</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We offer comprehensive coaching programs for 10th and 12th standard students 
            with expert faculty and proven teaching methodologies.
          </p>
        </div>

        {/* Subjects Icons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {subjects.map((subject) => (
            <div
              key={subject.name}
              className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-soft border border-border hover:shadow-medium transition-all hover:-translate-y-1"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${subject.color}`}>
                <subject.icon className="w-4 h-4" />
              </div>
              <span className="font-medium text-foreground text-sm">{subject.name}</span>
            </div>
          ))}
        </div>

        {/* Course Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {courses.map((course) => (
            <div
              key={course.title}
              className={`relative bg-card rounded-3xl p-6 md:p-8 shadow-soft hover:shadow-medium transition-all border-2 ${
                course.popular ? 'border-primary' : 'border-border'
              }`}
            >
              {course.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-foreground px-4 py-1 rounded-full text-sm font-semibold shadow-soft">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
                  {course.title}
                </h3>
                <span className="text-primary font-medium">{course.subtitle}</span>
              </div>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {course.description}
              </p>

              <ul className="space-y-3 mb-8">
                {course.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={scrollToContact}
                className={`w-full group ${
                  course.popular
                    ? 'bg-primary hover:bg-primary/90'
                    : 'bg-foreground hover:bg-foreground/90'
                }`}
                size="lg"
              >
                Enroll Now
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
