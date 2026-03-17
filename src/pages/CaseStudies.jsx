// pages/CaseStudies.jsx
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import ScrollReveal from '../components/ScrollReveal';

const CaseStudies = () => {
  const studies = [
    {
      company: 'Global Banking Corp',
      industry: 'Finance',
      title: '50% Reduction in Fraud Detection Time',
      results: ['50% faster detection', '$2M saved annually', '99.9% accuracy'],
      image: '🏦',
      color: 'from-blue-600 to-blue-800'
    },
    {
      company: 'HealthCare Plus',
      industry: 'Healthcare',
      title: 'AI-Powered Diagnosis with 95% Accuracy',
      results: ['95% accuracy rate', '30% faster diagnosis', '10k+ patients served'],
      image: '🏥',
      color: 'from-green-600 to-green-800'
    },
    {
      company: 'TechRetail Solutions',
      industry: 'Retail',
      title: '3x Customer Engagement Increase',
      results: ['300% engagement', '45% conversion', '2.5M customers'],
      image: '🛍️',
      color: 'from-purple-600 to-purple-800'
    },
    {
      company: 'Manufacturing Pro',
      industry: 'Manufacturing',
      title: '40% Efficiency Improvement',
      results: ['40% efficiency', '60% less downtime', '25% cost reduction'],
      image: '🏭',
      color: 'from-yellow-600 to-yellow-800'
    }
  ];

  return (
    <div className="pt-20">
      <section className="bg-dark-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Customer <span className="text-primary">Success</span> Stories
            </h1>
            <p className="text-xl text-gray-300">
              See how we've helped businesses transform and grow
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {studies.map((study, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className={`bg-gradient-to-br ${study.color} rounded-2xl p-8 text-white cursor-pointer group`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <span className="text-sm opacity-75">{study.industry}</span>
                      <h3 className="text-2xl font-bold mt-1">{study.company}</h3>
                    </div>
                    <div className="text-6xl">{study.image}</div>
                  </div>
                  <p className="text-xl font-semibold mb-6">{study.title}</p>
                  <div className="space-y-2 mb-6">
                    {study.results.map((result, i) => (
                      <div key={i} className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-white rounded-full mr-2"></span>
                        {result}
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 group-hover:gap-3 transition-all">
                    <span>Read Full Story</span>
                    <FiArrowRight />
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;