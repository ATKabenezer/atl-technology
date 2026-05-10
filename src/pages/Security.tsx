import { motion } from 'framer-motion';
import { Shield, Lock, Globe, CheckCircle2, AlertTriangle, Eye, Server, Zap, ArrowRight } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ScrollReveal from '../components/ScrollReveal';
import { Link } from 'react-router-dom';

const Security = () => {
  const securityMeasures = [
    {
      icon: Shield,
      title: 'Content Security Policy (CSP)',
      desc: 'Strict CSP headers prevent XSS attacks by controlling which resources can be loaded.',
      level: 'Implemented',
    },
    {
      icon: Lock,
      title: 'X-Frame-Options',
      desc: 'Prevents clickjacking attacks by blocking site from being embedded in frames.',
      level: 'Implemented',
    },
    {
      icon: Globe,
      title: 'HTTPS Encryption',
      desc: 'All communications are encrypted using TLS/SSL for secure data transmission.',
      level: 'Implemented',
    },
    {
      icon: Eye,
      title: 'Input Sanitization',
      desc: 'All user inputs are sanitized to prevent XSS and injection attacks.',
      level: 'Implemented',
    },
    {
      icon: Server,
      title: 'OWASP Top 10 Compliance',
      desc: 'Backend follows OWASP Top 10 security best practices for web applications.',
      level: 'Backend',
    },
    {
      icon: Zap,
      title: 'Botnet Protection',
      desc: 'Advanced threat detection and mitigation systems protect against distributed attacks.',
      level: 'Infrastructure',
    },
    {
      icon: AlertTriangle,
      title: 'Rate Limiting',
      desc: 'API endpoints are rate-limited to prevent brute force and abuse.',
      level: 'Implemented',
    },
    {
      icon: CheckCircle2,
      title: 'ISO 27001',
      desc: 'Information security management system certified for enterprise-grade protection.',
      level: 'Compliance',
    },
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
              Security & <span className="text-[#00D4FF]">Compliance</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl">
              Enterprise-grade security measures protecting your data and ensuring compliance with international standards
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our Security Approach</h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                We implement defense-in-depth security across all layers of our platform
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.1}>
              <GlassCard>
                <div className="w-16 h-16 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Shield size={32} className="text-[#00D4FF]" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-center">Client-Side</h3>
                <p className="text-gray-400 text-center">
                  Security headers, input validation, XSS protection, and secure communication
                </p>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <GlassCard>
                <div className="w-16 h-16 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Server size={32} className="text-[#00D4FF]" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-center">Backend</h3>
                <p className="text-gray-400 text-center">
                  OWASP compliance, authentication, and data encryption
                </p>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <GlassCard>
                <div className="w-16 h-16 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Zap size={32} className="text-[#00D4FF]" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-center">Infrastructure</h3>
                <p className="text-gray-400 text-center">
                  Botnet protection, DDoS mitigation, and network security
                </p>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Security Measures Grid */}
      <section className="py-24 bg-gradient-to-b from-[#050810] to-[#0A0E1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Security Measures</h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Comprehensive protection across all application layers
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {securityMeasures.map((measure, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <GlassCard>
                  <div className="flex items-start space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#0057FF]/20 to-[#00D4FF]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <measure.icon size={28} className="text-[#00D4FF]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">{measure.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          measure.level === 'Implemented' ? 'bg-green-500/20 text-green-400' :
                          measure.level === 'Backend' ? 'bg-blue-500/20 text-blue-400' :
                          measure.level === 'Infrastructure' ? 'bg-purple-500/20 text-purple-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {measure.level}
                        </span>
                      </div>
                      <p className="text-gray-400">{measure.desc}</p>
                    </div>
                  </div>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* OWASP Top 10 Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">OWASP Top 10 Compliance</h2>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                Our backend follows the OWASP Top 10 security standards
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { code: 'A01:2021', title: 'Broken Access Control', desc: 'Proper authentication and authorization mechanisms' },
              { code: 'A02:2021', title: 'Cryptographic Failures', desc: 'Strong encryption for sensitive data' },
              { code: 'A03:2021', title: 'Injection', desc: 'SQL injection prevention and input sanitization' },
              { code: 'A04:2021', title: 'Insecure Design', desc: 'Secure architectural patterns' },
              { code: 'A05:2021', title: 'Security Misconfiguration', desc: 'Proper server and application configuration' },
              { code: 'A06:2021', title: 'Vulnerable Components', desc: 'Up-to-date, secure third-party libraries' },
              { code: 'A07:2021', title: 'Auth Failures', desc: 'Secure session management' },
              { code: 'A08:2021', title: 'Data Integrity', desc: 'Input validation and data verification' },
              { code: 'A09:2021', title: 'Logging', desc: 'Comprehensive security monitoring' },
              { code: 'A10:2021', title: 'SSRF', desc: 'Server-side request validation' },
            ].map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.05}>
                <GlassCard>
                  <div className="flex items-start space-x-4">
                    <div className="px-3 py-2 bg-[#00D4FF]/10 rounded-lg font-mono text-sm text-[#00D4FF] flex-shrink-0">
                      {item.code}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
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
              Questions About Security?
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Our team is happy to discuss our security measures in detail.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#0057FF] to-[#00D4FF] text-white font-semibold rounded-lg hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] transition-all duration-300 hover:scale-105"
            >
              Contact Our Security Team
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default Security;
