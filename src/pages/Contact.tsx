import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ScrollReveal from '../components/ScrollReveal';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactInfo = [
    { icon: MapPin, title: 'Visit Us', content: 'Addis Ababa, Ethiopia' },
    { icon: Phone, title: 'Call Us', content: '+251 920 207 346' },
    { icon: Mail, title: 'Email Us', content: 'info@atltechnology.net.et' },
    { icon: Clock, title: 'Working Hours', content: 'Mon - Fri: 8:00 AM - 6:00 PM' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,212,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Get in <span className="text-[#00D4FF]">Touch</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl">
              Ready to transform your IT infrastructure? Let's discuss how we can help your business achieve its technology goals.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
                <p className="text-gray-400 mb-12">
                  Have a question or need a quote? Reach out to us and our team will get back to you within 24 hours.
                </p>

                <div className="space-y-6 mb-12">
                  {contactInfo.map((item, idx) => (
                    <GlassCard key={idx} hover={false}>
                      <div className="flex items-start">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                          <item.icon size={24} className="text-[#00D4FF]" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">{item.title}</h3>
                          <p className="text-gray-400">{item.content}</p>
                        </div>
                      </div>
                    </GlassCard>
                  ))}
                </div>

                {/* Map Placeholder */}
                <GlassCard className="h-64 flex items-center justify-center bg-gradient-to-br from-[#0057FF]/10 to-[#00D4FF]/10">
                  <div className="text-center">
                    <MapPin size={48} className="text-[#00D4FF] mx-auto mb-4" />
                    <p className="text-gray-400">Addis Ababa, Ethiopia</p>
                    <p className="text-gray-500 text-sm mt-1">Interactive map coming soon</p>
                  </div>
                </GlassCard>
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal delay={0.2}>
              <GlassCard>
                <h2 className="text-3xl font-bold mb-8">Send Us a Message</h2>
                
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle2 size={64} className="text-[#00D4FF] mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-gray-400">Thank you for reaching out. We'll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF] transition-all text-white placeholder-gray-500"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF] transition-all text-white placeholder-gray-500"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Company Name</label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF] transition-all text-white placeholder-gray-500"
                          placeholder="Your Company"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF] transition-all text-white placeholder-gray-500"
                          placeholder="+251 920 207 346"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Service Interested In</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF] transition-all text-white"
                      >
                        <option value="">Select a service</option>
                        <option value="cybersecurity">Cybersecurity</option>
                        <option value="infrastructure">IT Infrastructure</option>
                        <option value="cloud">Cloud Solutions</option>
                        <option value="consulting">IT Consulting</option>
                        <option value="managed">Managed IT Services</option>
                        <option value="data">Data Solutions</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Your Message *</label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-[#00D4FF] focus:outline-none focus:ring-1 focus:ring-[#00D4FF] transition-all text-white placeholder-gray-500 resize-none"
                        placeholder="Tell us about your project or inquiry..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-8 py-4 bg-gradient-to-r from-[#0057FF] to-[#00D4FF] text-white font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-all duration-300 hover:scale-[1.02] flex items-center justify-center"
                    >
                      Send Message
                      <Send className="ml-2" size={20} />
                    </button>
                  </form>
                )}
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Calendly Section */}
      <section className="py-24 bg-gradient-to-b from-[#050810] to-[#0A0E1A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Schedule a Consultation</h2>
            <p className="text-xl text-gray-400 mb-10">
              Prefer to talk directly? Book a free consultation with our experts at a time that works for you.
            </p>
            <a
              href="https://calendly.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#0057FF] to-[#00D4FF] text-white font-semibold rounded-lg hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] transition-all duration-300 hover:scale-105"
            >
              Book a Meeting
              <ArrowRight className="ml-2" size={20} />
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-400">
                Quick answers to common questions
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-6">
            {[
              {
                q: 'What industries do you serve?',
                a: 'We serve clients across Ethiopia including banking, healthcare, government, telecommunications, manufacturing, education, retail, and logistics sectors.',
              },
              {
                q: 'What is your typical project timeline?',
                a: 'Project timelines vary based on scope and complexity. Small projects may take 2-4 weeks, while larger transformations can span 6-24 months.',
              },
              {
                q: 'Do you work with international clients?',
                a: 'Absolutely! While we are based in Ethiopia, we serve clients across Ethiopia and internationally. Our team is experienced in remote project delivery.',
              },
              {
                q: 'What services do you offer?',
                a: 'We offer comprehensive IT solutions including cybersecurity, IT infrastructure, cloud services, IT consulting, managed IT services and data solutions.',
              },
            ].map((faq, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <GlassCard>
                  <h3 className="text-lg font-bold mb-2">{faq.q}</h3>
                  <p className="text-gray-400">{faq.a}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
