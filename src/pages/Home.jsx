// pages/Home.jsx
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTrendingUp, FiShield, FiCpu, FiUsers, FiAward } from 'react-icons/fi';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/ui/Button';

const Home = () => {
  const solutions = [
    { icon: <FiCpu className="w-8 h-8" />, title: 'AI & Automation', desc: 'Intelligent automation for business processes', color: 'from-blue-500 to-cyan-500' },
    { icon: <FiTrendingUp className="w-8 h-8" />, title: 'Data Analytics', desc: 'Turn data into actionable insights', color: 'from-purple-500 to-pink-500' },
    { icon: <FiShield className="w-8 h-8" />, title: 'Cybersecurity', desc: 'Enterprise-grade security solutions', color: 'from-red-500 to-orange-500' },
  ];

  const industries = [
    { name: 'Banking & Finance', icon: '🏦', color: 'bg-blue-100 text-blue-600' },
    { name: 'Healthcare', icon: '🏥', color: 'bg-green-100 text-green-600' },
    { name: 'Retail', icon: '🛍️', color: 'bg-purple-100 text-purple-600' },
    { name: 'Manufacturing', icon: '🏭', color: 'bg-yellow-100 text-yellow-600' },
    { name: 'Technology', icon: '💻', color: 'bg-indigo-100 text-indigo-600' },
    { name: 'Government', icon: '🏛️', color: 'bg-gray-100 text-gray-600' },
  ];

  const caseStudies = [
    { company: 'Global Bank', title: '50% Reduction in Fraud', image: '🏦', color: 'from-blue-600 to-blue-800' },
    { company: 'HealthCare Plus', title: 'AI Diagnosis Accuracy 95%', image: '🏥', color: 'from-green-600 to-green-800' },
    { company: 'TechRetail', title: '3x Customer Engagement', image: '🛍️', color: 'from-purple-600 to-purple-800' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-dark-bg text-white overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-primary/20 rounded-full text-primary font-semibold mb-6"
            >
               Digital Transformation Leader
            </motion.div>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Transform Your Business with{' '}
              <span className="text-primary">Intelligent Technology</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-10 max-w-2xl">
              Enterprise solutions that drive digital transformation, enhance security, and accelerate growth for global businesses.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" size="large" icon>
                Get Started
              </Button>
              <Button variant="outline" size="large">
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-8 mt-12">
              <div className="flex -space-x-2">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gray-600 border-2 border-white flex items-center justify-center text-sm font-bold">
                    {i}
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <span className="font-bold text-2xl">500+</span>
                <span className="text-gray-400 ml-2">Enterprise Clients</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Solutions */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-dark-bg mb-4">
                Featured Solutions
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive technology solutions tailored to your business needs
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <ScrollReveal key={index} delay={index * 0.2}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`}></div>
                  <div className="relative">
                    <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                      {solution.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{solution.title}</h3>
                    <p className="text-gray-600 mb-4">{solution.desc}</p>
                    <Link to="/solutions" className="text-primary font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                      Learn More <FiArrowRight />
                    </Link>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-dark-bg mb-4">
                Industries We Serve
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Transforming businesses across various sectors
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((industry, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className={`${industry.color} p-6 rounded-xl text-center cursor-pointer hover:shadow-xl transition-all`}
                >
                  <div className="text-4xl mb-2">{industry.icon}</div>
                  <div className="font-semibold">{industry.name}</div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-dark-bg mb-4">
                  Customer Success Stories
                </h2>
                <p className="text-xl text-gray-600">
                  See how we've helped businesses transform
                </p>
              </div>
              <Link to="/case-studies" className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                View All <FiArrowRight />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <ScrollReveal key={index} delay={index * 0.2}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className={`bg-gradient-to-br ${study.color} rounded-2xl p-8 text-white cursor-pointer group`}
                >
                  <div className="text-6xl mb-4">{study.image}</div>
                  <h3 className="text-2xl font-bold mb-2">{study.company}</h3>
                  <p className="text-white/90 mb-4">{study.title}</p>
                  <div className="flex items-center gap-2 group-hover:gap-3 transition-all">
                    <span>Read Case Study</span>
                    <FiArrowRight />
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,...')] opacity-10"></div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center text-white px-4 relative z-10"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
            Join 500+ enterprises that trust us for their digital transformation journey
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to="/contact"
              className="inline-block bg-white text-primary px-10 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;