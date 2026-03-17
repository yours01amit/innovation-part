// pages/Solutions.jsx
import { motion } from 'framer-motion';
import { FiBriefcase, FiGlobe, FiTrendingUp, FiUsers, FiBarChart2, FiSettings } from 'react-icons/fi';
import ScrollReveal from '../components/ScrollReveal';

const Solutions = () => {
  const solutions = [
    {
      icon: <FiBriefcase className="w-8 h-8" />,
      title: 'Digital Transformation',
      desc: 'End-to-end digital transformation solutions for modern enterprises',
      benefits: ['Increased Efficiency', 'Reduced Costs', 'Better Customer Experience']
    },
    {
      icon: <FiGlobe className="w-8 h-8" />,
      title: 'Global Operations',
      desc: 'Manage and optimize global business operations with our platform',
      benefits: ['Unified Platform', 'Real-time Insights', 'Scalable Architecture']
    },
    {
      icon: <FiTrendingUp className="w-8 h-8" />,
      title: 'Business Growth',
      desc: 'Accelerate business growth with data-driven strategies',
      benefits: ['Market Intelligence', 'Competitive Analysis', 'Growth Forecasting']
    },
    {
      icon: <FiUsers className="w-8 h-8" />,
      title: 'Customer Experience',
      desc: 'Enhance customer experience across all touchpoints',
      benefits: ['Personalization', 'Omnichannel Support', 'Customer Analytics']
    },
    {
      icon: <FiBarChart2 className="w-8 h-8" />,
      title: 'Performance Optimization',
      desc: 'Optimize business performance with advanced analytics',
      benefits: ['KPI Tracking', 'Performance Metrics', 'Automated Reporting']
    },
    {
      icon: <FiSettings className="w-8 h-8" />,
      title: 'IT Modernization',
      desc: 'Modernize IT infrastructure for the digital age',
      benefits: ['Cloud Migration', 'Legacy Modernization', 'DevOps Implementation']
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Enterprise Solutions
            </h1>
            <p className="text-xl opacity-90">
              Comprehensive solutions tailored to your business challenges
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="text-primary mb-4">{solution.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{solution.title}</h3>
                  <p className="text-gray-600 mb-4">{solution.desc}</p>
                  <ul className="space-y-2">
                    {solution.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center text-gray-600">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;