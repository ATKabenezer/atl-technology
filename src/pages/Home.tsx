import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Shield, Server, Cloud, Database, Cpu, Network, ChevronRight, Lock, Award } from 'lucide-react';
import ParticleBackground from '../components/ParticleBackground';
import GlassCard from '../components/GlassCard';
import ScrollReveal from '../components/ScrollReveal';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Enterprise-Grade Cybersecurity Solutions",
      icon: Shield,
    },
    {
      title: "Expert IT Consulting Services",
      icon: Cpu,
    },
    {
      title: "Comprehensive IT Infrastructure",
      icon: Server,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    { icon: Shield, title: 'Cybersecurity', desc: 'Enterprise-grade security solutions to protect your digital assets' },
    { icon: Server, title: 'IT Infrastructure', desc: 'Robust infrastructure design and implementation' },
    { icon: Cloud, title: 'Cloud Solutions', desc: 'Scalable cloud migration and management services' },
    { icon: Cpu, title: 'IT Consulting', desc: 'Strategic technology consulting for business growth' },
    { icon: Network, title: 'Managed IT', desc: 'Comprehensive managed IT services and support' },
    { icon: Database, title: 'Data Solutions', desc: 'Advanced data analytics and management' },
  ];

  const steps = [
    { num: '01', title: 'Discovery', desc: 'We analyze your needs and assess current infrastructure' },
    { num: '02', title: 'Strategy', desc: 'Custom solutions designed for your business goals' },
    { num: '03', title: 'Implementation', desc: 'Seamless deployment with minimal disruption' },
    { num: '04', title: 'Support', desc: '24/7 monitoring and ongoing optimization' },
  ];

  const industries = [
    { name: 'Banking & Finance', icon: '🏦' },
    { name: 'Healthcare', icon: '🏥' },
    { name: 'Government', icon: '🏛️' },
    { name: 'Telecommunications', icon: '📡' },
    { name: 'Manufacturing', icon: '🏭' },
    { name: 'Education', icon: '🎓' },
    { name: 'Retail', icon: '🛒' },
    { name: 'Logistics', icon: '🚚' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <ParticleBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0E1A]/50 to-[#0A0E1A]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
                {(() => {
                  const Icon = slides[currentSlide].icon;
                  return <Icon size={40} className="text-[#00D4FF]" />;
                })()}
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-10 bg-gradient-to-r from-white via-[#00D4FF] to-[#0057FF] bg-clip-text text-transparent">
                {slides[currentSlide].title}
              </h1>
            </motion.div>
          </AnimatePresence>

          {/* Slide Indicators */}
          <div className="flex justify-center gap-3 mb-10">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  idx === currentSlide ? 'bg-[#00D4FF] w-12' : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-8 py-4 bg-gradient-to-r from-[#0057FF] to-[#00D4FF] text-white font-semibold rounded-lg hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] transition-all duration-300 hover:scale-105 flex items-center justify-center"
              >
                Get Started
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white font-semibold rounded-lg hover:bg-white/20 transition-all duration-300 flex items-center justify-center"
              >
                Our Services
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-[#00D4FF] rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Security Badges Section */}
      <section className="py-16 bg-gradient-to-b from-[#0A0E1A] to-[#050810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Security & Compliance</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Built with enterprise-grade security standards
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ScrollReveal delay={0.1}>
              <GlassCard hover={false} className="text-center py-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Shield size={24} className="text-[#00D4FF]" />
                </div>
                <h3 className="text-lg font-bold mb-2">OWASP Top 10</h3>
                <p className="text-gray-400 text-sm">Compliant with industry web security standards</p>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <GlassCard hover={false} className="text-center py-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Lock size={24} className="text-[#00D4FF]" />
                </div>
                <h3 className="text-lg font-bold mb-2">Botnet Protection</h3>
                <p className="text-gray-400 text-sm">Advanced threat detection & mitigation</p>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <GlassCard hover={false} className="text-center py-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Award size={24} className="text-[#00D4FF]" />
                </div>
                <h3 className="text-lg font-bold mb-2">ISO 27001</h3>
                <p className="text-gray-400 text-sm">Certified information security management</p>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Comprehensive IT solutions tailored to your business needs
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <GlassCard>
                  <div className="w-14 h-14 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-xl flex items-center justify-center mb-6">
                    <service.icon size={28} className="text-[#00D4FF]" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.desc}</p>
                  <Link
                    to="/services"
                    className="inline-flex items-center text-[#00D4FF] hover:text-white transition-colors"
                  >
                    Learn More <ChevronRight size={16} className="ml-1" />
                  </Link>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>



      {/* How We Work Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">How We Work</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                A proven methodology that delivers results
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="relative">
                  <div className="text-6xl font-bold text-[#00D4FF]/10 mb-4">{step.num}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-400">{step.desc}</p>
                  {idx < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-20 right-0 w-1/2 h-0.5 bg-gradient-to-r from-[#0057FF] to-[#00D4FF]" />
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-gradient-to-b from-[#050810] to-[#0A0E1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Industries We Serve</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Trusted across diverse sectors
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {industries.map((industry, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.05}>
                <GlassCard hover={false} className="text-center py-8">
                  <div className="text-4xl mb-4">{industry.icon}</div>
                  <p className="font-semibold">{industry.name}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>



      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0057FF]/10 to-[#00D4FF]/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your IT Infrastructure?
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Let's discuss how we can help your business achieve its technology goals.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#0057FF] to-[#00D4FF] text-white font-semibold rounded-lg hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] transition-all duration-300 hover:scale-105"
            >
              Get a Free Quote
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default Home;