import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const SERVICE_ID = 'service_sofzcxh';
const TEMPLATE_ID = 'template_69cyek8';
const PUBLIC_KEY = '12kKlzsioyTkJuKUd';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    details: ['123 Education Street', 'City Center, State 110001'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: ['+9123456780', '+0123456789'],
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: ['info@ssacademy.com', 'admissions@ssacademy.com'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['Mon - Sat: 8:00 AM - 8:00 PM', 'Sunday: 9:00 AM - 2:00 PM'],
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        },
        PUBLIC_KEY
      );

      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });

      toast({
        title: 'Message Sent Successfully',
        description: 'We will contact you within 24 hours.',
      });

      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

          {/* Contact Form */}
          <div className="bg-card p-8 rounded-3xl shadow-soft border">
            <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>

            {isSubmitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                <p className="text-lg font-semibold">
                  Thank you! Your message has been sent.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <Input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <Input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />

                <Textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="grid sm:grid-cols-2 gap-4">
            {contactInfo.map((item) => (
              <div key={item.title} className="bg-card p-5 rounded-2xl border">
                <item.icon className="w-6 h-6 text-primary mb-2" />
                <h4 className="font-semibold">{item.title}</h4>
                {item.details.map((d, i) => (
                  <p key={i} className="text-sm text-muted-foreground">
                    {d}
                  </p>
                ))}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
