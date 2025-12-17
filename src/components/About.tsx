import { CheckCircle, Target, Lightbulb, Heart } from 'lucide-react';

const features = [
  'Experienced & Qualified Faculty',
  'Personalized Attention',
  'Regular Tests & Assessments',
  'Doubt Clearing Sessions',
  'Study Materials Provided',
  'Parent-Teacher Meetings',
];

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-primary text-sm font-semibold">About Us</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
              Nurturing Future Leaders Since{' '}
              <span className="text-primary">2014</span>
            </h2>

            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              SS Academy is a premier coaching institute dedicated to providing quality education 
              for students of classes 10th and 12th. Our mission is to empower students with 
              knowledge, skills, and confidence to excel in their academic journey.
            </p>

            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              With over a decade of experience, we have helped thousands of students achieve 
              their dreams and secure admissions in top institutions across the country.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map((feature, index) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent transition-colors group"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Values Cards */}
          <div className="order-1 lg:order-2">
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {/* Mission Card */}
              <div className="bg-card p-6 rounded-2xl shadow-soft hover:shadow-medium transition-shadow border border-border group">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">Our Mission</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  To provide holistic education that develops academic excellence and life skills.
                </p>
              </div>

              {/* Vision Card */}
              <div className="bg-card p-6 rounded-2xl shadow-soft hover:shadow-medium transition-shadow border border-border group sm:mt-8">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                  <Lightbulb className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">Our Vision</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  To be the most trusted coaching institute known for transforming students into achievers.
                </p>
              </div>

              {/* Values Card */}
              <div className="bg-card p-6 rounded-2xl shadow-soft hover:shadow-medium transition-shadow border border-border group">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-2">Our Values</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Integrity, dedication, innovation, and student-centric approach in everything we do.
                </p>
              </div>

              {/* Stats Card */}
              <div className="bg-primary p-6 rounded-2xl shadow-medium group sm:mt-8">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">10+</div>
                  <div className="text-primary-foreground/80 font-medium">Years of Trust</div>
                  <div className="mt-4 pt-4 border-t border-primary-foreground/20">
                    <div className="text-2xl font-bold text-gold">5000+</div>
                    <div className="text-primary-foreground/70 text-sm">Success Stories</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
