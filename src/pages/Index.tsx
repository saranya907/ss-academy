import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Courses from '@/components/Courses';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>SS Academy - Premier Coaching for 10th & 12th Standard | Excellence in Education</title>
        <meta 
          name="description" 
          content="SS Academy offers expert coaching for 10th and 12th standard students. Join our premier institute for personalized attention, qualified teachers, and 95% success rate. Enroll now!" 
        />
        <meta name="keywords" content="coaching institute, 10th class coaching, 12th class coaching, board exam preparation, JEE foundation, NEET preparation, SS Academy" />
        <link rel="canonical" href="https://ssacademy.com" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Stats />
          <About />
          <Courses />
          <WhyChooseUs />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
