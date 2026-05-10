import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Filter, Building2, Shield, Cloud, Database } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ScrollReveal from '../components/ScrollReveal';
import { Link } from 'react-router-dom';

const CaseStudies = () => {
  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'banking', label: 'Banking' },
    { id: 'healthcare', label: 'Healthcare' },
    { id: 'government', label: 'Government' },
    { id: 'enterprise', label: 'Enterprise' },
  ];

  const caseStudies = [
    {
      id: 1,
      title: 'Digital Transformation for Major Bank',
      category: 'banking',
      client: 'Ethiopian Commercial Bank',
      duration: '18 months',
      description: 'Complete digital transformation including core banking system migration, mobile banking platform, and enhanced security infrastructure.',
      results: ['99.9% system uptime', '60% faster transactions', '40% cost reduction', 'Enhanced security posture'],
      icon: Building2,
      image: '🏦',
    },
    {
      id: 2,
      title: 'Healthcare IT Infrastructure',
      category: 'healthcare',
      client: 'Black Lion Hospital',
      duration: '12 months',
      description: 'Implementation of comprehensive healthcare IT system including electronic health records, telemedicine platform, and secure data management.',
      results: ['Improved patient care', 'Streamlined operations', 'Secure patient data', 'Remote consultation capability'],
      icon: Shield,
      image: '🏥',
    },
    {
      id: 3,
      title: 'Government Cloud Migration',
      category: 'government',
      client: 'Ministry of Technology',
      duration: '24 months',
      description: 'Large-scale cloud migration project moving critical government services to secure, compliant cloud infrastructure with enhanced accessibility.',
      results: ['Improved service delivery', 'Enhanced security', 'Cost savings', 'Scalable infrastructure'],
      icon: Cloud,
      image: '🏛️',
    },
    {
      id: 4,
      title: 'Enterprise Data Analytics Platform',
      category: 'enterprise',
      client: 'Ethio Telecom',
      duration: '15 months',
      description: 'Design and implementation of enterprise-grade data analytics platform enabling real-time insights and data-driven decision making.',
      results: ['Real-time analytics', 'Improved decision making', 'Data-driven insights', 'Scalable platform'],
      icon: Database,
      image: '📊',
    },
    {
      id: 5,
      title: 'Cybersecurity Implementation',
      category: 'banking',
      client: 'Bank of Abyssinia',
      duration: '9 months',
      description: 'Comprehensive cybersecurity solution including SIEM implementation, threat detection, and security operations center setup.',
      results: ['Advanced threat detection', '24/7 monitoring', 'Compliance achievement', 'Reduced security incidents'],
      icon: Shield,
      image: '🔐',
    },
    {
      id: 6,
      title: 'Managed IT Services',
      category: 'enterprise',
      client: 'MIDROC Ethiopia',
      duration: 'Ongoing',
      description: 'End-to-end managed IT services providing 24/7 support, infrastructure monitoring, and proactive maintenance across multiple business units.',
      results: ['Reduced downtime', 'Cost optimization', 'Expert support', 'Proactive monitoring'],
      icon: Building2,
      image: '🏢',
    },
  ];

  const filteredStudies = filter === 'all' 
    ? caseStudies 
    : caseStudies.filter(study => study.category === filter);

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
              Case <span className="text-[#00D4FF]">Studies</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl">
              Explore our successful projects and see how we've helped businesses transform their technology infrastructure.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-wrap gap-4 justify-center">
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center ${
                    filter === f.id
                      ? 'bg-gradient-to-r from-[#0057FF] to-[#00D4FF] text-white shadow-[0_0_20px_rgba(0,212,255,0.3)]'
                      : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-[#00D4FF]/50'
                  }`}
                >
                  <Filter size={18} className="mr-2" />
                  {f.label}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStudies.map((study, idx) => (
              <ScrollReveal key={study.id} delay={idx * 0.1}>
                <GlassCard>
                  <div className="text-6xl mb-6">{study.image}</div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[#00D4FF] text-sm font-medium uppercase tracking-wider">
                      {filters.find(f => f.id === study.category)?.label}
                    </span>
                    <span className="text-gray-500 text-sm">{study.duration}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{study.title}</h3>
                  <p className="text-gray-400 mb-4">{study.client}</p>
                  <p className="text-gray-300 mb-6">{study.description}</p>
                  
                  <div className="border-t border-white/10 pt-4">
                    <p className="text-sm font-semibold mb-3">Key Results:</p>
                    <ul className="space-y-2">
                      {study.results.slice(0, 3).map((result, rIdx) => (
                        <li key={rIdx} className="flex items-center text-sm text-gray-400">
                          <div className="w-1.5 h-1.5 bg-[#00D4FF] rounded-full mr-2" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>

          {filteredStudies.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-400 text-lg">No case studies found for this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-b from-[#050810] to-[#0A0E1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Impact</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Numbers that speak for themselves
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '500+', label: 'Projects Completed' },
              { value: '98%', label: 'Client Satisfaction' },
              { value: '15+', label: 'Industries Served' },
              { value: '10+', label: 'Countries Reached' },
            ].map((stat, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-[#00D4FF] mb-2">{stat.value}</div>
                  <p className="text-gray-400">{stat.label}</p>
                </div>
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
              Let's Create Your Success Story
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Ready to transform your business? Let's discuss your project.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#0057FF] to-[#00D4FF] text-white font-semibold rounded-lg hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] transition-all duration-300 hover:scale-105"
            >
              Start Your Project
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default CaseStudies;