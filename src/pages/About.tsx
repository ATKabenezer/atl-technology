import { motion } from 'framer-motion';
import { Target, Users, Award, Zap, CheckCircle2, ArrowRight, Shield, Lock, Globe } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ScrollReveal from '../components/ScrollReveal';
import { Link } from 'react-router-dom';

const About = () => {
  const values = [
    { icon: Award, title: 'Excellence', desc: 'Delivering the highest quality standards in every project we undertake.' },
    { icon: Users, title: 'Integrity', desc: 'Our experts operate with unwavering honesty and transparency in every engagement.' },
    { icon: Zap, title: 'Innovation', desc: 'Leveraging proven technologies to solve complex business challenges.' },
    { icon: Target, title: 'Efficiency', desc: 'Highly knowledgeable experts delivering solutions with precision and speed.' },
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
              About <span className="text-[#00D4FF]">ATL Technology</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl">
              Backed by 10+ highly knowledgeable and efficient experts with unwavering integrity. Delivering enterprise-grade IT solutions trusted by organizations across Ethiopia.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div>
                <h2 className="text-4xl font-bold mb-6">Our Expertise</h2>
                <div className="space-y-4 text-gray-400">
                  <p>
                    ATL Technology was founded with a clear vision: to deliver world-class cybersecurity, cloud infrastructure, and IT consulting services to organizations across Ethiopia. Our team brings together highly knowledgeable professionals with deep expertise in enterprise technology solutions.
                  </p>
                  <p>
                    Our experts are efficient and operate with unwavering integrity in every engagement. With hands-on implementation experience across banking, healthcare, government, and enterprise sectors, we understand complex business challenges and deliver solutions that drive real results.
                  </p>
                  <p>
                    We are building a reputation as a trusted technology partner by consistently delivering measurable value and long-term success for our clients. Our commitment to excellence ensures that every project meets the highest industry standards.
                  </p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <GlassCard className="p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4">
                    <div className="text-4xl font-bold text-[#00D4FF] mb-2">10+</div>
                    <p className="text-gray-400">Expert Professionals</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl font-bold text-[#00D4FF] mb-2">100%</div>
                    <p className="text-gray-400">Committed to Excellence</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl font-bold text-[#00D4FF] mb-2">24/7</div>
                    <p className="text-gray-400">Support Available</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-4xl font-bold text-[#00D4FF] mb-2">ISO</div>
                    <p className="text-gray-400">Certified Standards</p>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gradient-to-b from-[#050810] to-[#0A0E1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <ScrollReveal>
              <GlassCard>
                <h3 className="text-2xl font-bold mb-4 text-[#00D4FF]">Our Mission</h3>
                <p className="text-gray-300 text-lg">
                  To deliver reliable, secure, and scalable IT solutions that empower organizations to achieve their business goals through technology excellence.
                </p>
              </GlassCard>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <GlassCard>
                <h3 className="text-2xl font-bold mb-4 text-[#00D4FF]">Our Vision</h3>
                <p className="text-gray-300 text-lg">
                  To be the premier technology partner in Ethiopia, recognized for delivering exceptional IT solutions that drive measurable business outcomes.
                </p>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                The principles that define our approach
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <GlassCard>
                  <div className="w-14 h-14 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-xl flex items-center justify-center mb-6">
                    <value.icon size={28} className="text-[#00D4FF]" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-gray-400">{value.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Compliance Section */}
      <section className="py-24 bg-gradient-to-b from-[#050810] to-[#0A0E1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Security & Compliance</h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Enterprise-grade security measures and industry-standard compliance to protect your business
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <ScrollReveal>
              <GlassCard>
                <div className="w-14 h-14 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-xl flex items-center justify-center mb-6">
                  <Shield size={28} className="text-[#00D4FF]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">OWASP Top 10 Compliance</h3>
                <p className="text-gray-400 mb-4">
                  Our solutions are built following OWASP Top 10 security standards, protecting against the most critical web application security risks including injection flaws, broken authentication, and sensitive data exposure.
                </p>
                <ul className="space-y-2">
                  {['Injection Protection', 'Broken Authentication Prevention', 'XSS Mitigation', 'Security Misconfiguration Checks', 'Sensitive Data Protection'].map((item, idx) => (
                    <li key={idx} className="flex items-center text-gray-300">
                      <CheckCircle2 size={16} className="text-[#00D4FF] mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <GlassCard>
                <div className="w-14 h-14 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-xl flex items-center justify-center mb-6">
                  <Globe size={28} className="text-[#00D4FF]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Botnet Protection</h3>
                <p className="text-gray-400 mb-4">
                  Advanced botnet detection and mitigation systems protect your infrastructure from distributed attacks, ensuring service availability and preventing unauthorized access.
                </p>
                <ul className="space-y-2">
                  {['Real-time Threat Detection', 'DDoS Mitigation', 'Traffic Analysis', 'IP Reputation Filtering', 'Automated Blocking'].map((item, idx) => (
                    <li key={idx} className="flex items-center text-gray-300">
                      <CheckCircle2 size={16} className="text-[#00D4FF] mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.3}>
            <GlassCard className="p-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Lock size={24} className="text-[#00D4FF]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Additional Security Measures</h3>
                  <p className="text-gray-400">
                    Beyond OWASP and botnet protection, we implement comprehensive security frameworks including ISO 27001 standards, regular security audits, penetration testing, and continuous monitoring to ensure your digital assets remain protected.
                  </p>
                </div>
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0057FF]/10 to-[#00D4FF]/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Join Our Team
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              We're always looking for talented individuals to join our growing team.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#0057FF] to-[#00D4FF] text-white font-semibold rounded-lg hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] transition-all duration-300 hover:scale-105"
            >
              View Open Positions
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default About;