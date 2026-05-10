import { motion } from 'framer-motion';
import { Shield, Server, Cloud, Cpu, Network, Database, CheckCircle2, ArrowRight, Lock, HardDrive, Globe, BarChart, Monitor, RefreshCw } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ScrollReveal from '../components/ScrollReveal';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 'cybersecurity',
      icon: Shield,
      title: 'Cybersecurity',
      desc: 'Comprehensive security solutions to protect your digital assets',
      features: [
        'Threat Detection & Response',
        'Security Audits & Assessments',
        'Penetration Testing',
        'Security Awareness Training',
        'Incident Response Planning',
        'Compliance Management',
      ],
    },
    {
      id: 'infrastructure',
      icon: Server,
      title: 'IT Infrastructure',
      desc: 'Design, deployment, and management of robust IT infrastructure',
      features: [
        'Network Design & Implementation',
        'Server Virtualization',
        'Data Center Solutions',
        'Disaster Recovery Planning',
        'Infrastructure Monitoring',
        'Performance Optimization',
      ],
    },
    {
      id: 'cloud',
      icon: Cloud,
      title: 'Cloud Solutions',
      desc: 'Scalable cloud services for modern businesses',
      features: [
        'Cloud Migration Services',
        'AWS/Azure/GCP Expertise',
        'Hybrid Cloud Solutions',
        'Cloud Cost Optimization',
        'DevOps Implementation',
        'Cloud Security',
      ],
    },
    {
      id: 'consulting',
      icon: Cpu,
      title: 'IT Consulting',
      desc: 'Strategic technology guidance for business growth',
      features: [
        'Digital Transformation Strategy',
        'Technology Roadmapping',
        'IT Governance',
        'Vendor Management',
        'Process Optimization',
        'ROI Analysis',
      ],
    },
    {
      id: 'managed',
      icon: Network,
      title: 'Managed IT Services',
      desc: '24/7 proactive IT support and management',
      features: [
        '24/7 Help Desk Support',
        'Remote Monitoring',
        'Patch Management',
        'Backup & Recovery',
        'Software Updates',
        'SLA-Based Support',
      ],
    },
    {
      id: 'data',
      icon: Database,
      title: 'Data Solutions',
      desc: 'Advanced data management and analytics',
      features: [
        'Business Intelligence',
        'Data Warehousing',
        'Data Analytics & Visualization',
        'Big Data Solutions',
        'Data Migration',
        'Data Governance',
      ],
    },
  ];

  const whyChooseUs = [
    { icon: Globe, title: 'Global Standards', desc: 'International best practices tailored for local markets' },
    { icon: Lock, title: 'Security First', desc: 'Built-in security across all solutions' },
    { icon: RefreshCw, title: '24/7 Support', desc: 'Round-the-clock expert assistance' },
    { icon: BarChart, title: 'Proven Results', desc: 'Track record of successful implementations' },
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
              Our <span className="text-[#00D4FF]">Services</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl">
              Comprehensive IT solutions designed to transform your business and drive growth in the digital age.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 0.1}>
                <div id={service.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div>
                    <div className="w-16 h-16 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-2xl flex items-center justify-center mb-6">
                      <service.icon size={32} className="text-[#00D4FF]" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">{service.title}</h2>
                    <p className="text-gray-400 text-lg mb-8">{service.desc}</p>
                    
                    <h3 className="text-xl font-semibold mb-4">Key Capabilities:</h3>
                    <ul className="space-y-3">
                      {service.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start">
                          <CheckCircle2 size={20} className="text-[#00D4FF] mr-3 flex-shrink-0 mt-1" />
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <GlassCard className="p-8">
                    <h3 className="text-xl font-bold mb-6">Get Started with {service.title}</h3>
                    <p className="text-gray-400 mb-6">
                      Ready to enhance your business with our {service.title.toLowerCase()} solutions? Let's discuss your needs.
                    </p>
                    <Link
                      to="/contact"
                      className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#0057FF] to-[#00D4FF] text-white font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-all duration-300 hover:scale-105"
                    >
                      Request a Quote
                      <ArrowRight className="ml-2" size={18} />
                    </Link>
                  </GlassCard>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gradient-to-b from-[#050810] to-[#0A0E1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Us</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                What sets ATL Technology apart
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <GlassCard className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <item.icon size={32} className="text-[#00D4FF]" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Engagement Process</h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                A structured approach to delivering excellence
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Consultation', desc: 'Understanding your business needs and objectives' },
              { num: '02', title: 'Assessment', desc: 'Comprehensive analysis of current infrastructure' },
              { num: '03', title: 'Solution Design', desc: 'Customized solutions tailored to your requirements' },
              { num: '04', title: 'Implementation', desc: 'Seamless deployment with ongoing support' },
            ].map((step, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="text-center">
                  <div className="text-6xl font-bold text-[#00D4FF]/10 mb-4">{step.num}</div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-400">{step.desc}</p>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Let's discuss how our services can help your business achieve its technology goals.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#0057FF] to-[#00D4FF] text-white font-semibold rounded-lg hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] transition-all duration-300 hover:scale-105"
            >
              Contact Us Today
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default Services;