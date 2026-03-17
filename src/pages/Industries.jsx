// pages/Industries.jsx
import { motion } from 'framer-motion';
import ScrollReveal from '../components/ScrollReveal';

const Industries = () => {
  const industries = [
    {
      name: 'Banking & Finance',
      icon: '🏦',
      description: 'Secure, compliant digital solutions for financial institutions',
      challenges: ['Regulatory Compliance', 'Fraud Prevention', 'Digital Banking'],
      color: 'bg-blue-50'
    },
    {
      name: 'Healthcare',
      icon: '🏥',
      description: 'Transform patient care with innovative healthtech solutions',
      challenges: ['Patient Data Security', 'Telemedicine', 'Health Analytics'],
      color: 'bg-green-50'
    },
    {
      name: 'Retail',
      icon: '🛍️',
      description: 'Create seamless omnichannel retail experiences',
      challenges: ['Inventory Management', 'Customer Engagement', 'E-commerce'],
      color: 'bg-purple-50'
    },
    {
      name: 'Manufacturing',
      icon: '🏭',
      description: 'Smart manufacturing with Industry 4.0 solutions',
      challenges: ['Supply Chain', 'Predictive Maintenance', 'Quality Control'],
      color: 'bg-yellow-50'
    },
    {
      name: 'Technology',
      icon: '💻',
      description: 'Innovation platforms for tech companies',
      challenges: ['Rapid Development', 'Scalability', 'Time to Market'],
      color: 'bg-indigo-50'
    },
    {
      name: 'Government',
      icon: '🏛️',
      description: 'Modern, secure solutions for public sector',
      challenges: ['Data Security', 'Public Services', 'Compliance'],
      color: 'bg-gray-50'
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
              Industries We <span className="text-primary">Serve</span>
            </h1>
            <p className="text-xl text-gray-300">
              Specialized solutions for every industry
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className={`${industry.color} rounded-2xl p-8 cursor-pointer hover:shadow-xl transition-all`}
                >
                  <div className="text-6xl mb-4">{industry.icon}</div>
                  <h3 className="text-2xl font-bold mb-3">{industry.name}</h3>
                  <p className="text-gray-600 mb-4">{industry.description}</p>
                  <div className="space-y-2">
                    {industry.challenges.map((challenge, i) => (
                      <div key={i} className="flex items-center text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                        {challenge}
                      </div>
                    ))}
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

export default Industries;