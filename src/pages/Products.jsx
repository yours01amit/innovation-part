// pages/Products.jsx
import { motion } from 'framer-motion';
import { FiCpu, FiDatabase, FiShield, FiMonitor, FiCloud, FiLock, FiTrendingUp, FiCode } from 'react-icons/fi';
import ScrollReveal from '../components/ScrollReveal';

const Products = () => {
  const products = [
    {
      icon: <FiCpu className="w-12 h-12" />,
      title: 'AI & Automation',
      desc: 'Intelligent automation solutions that streamline operations and drive efficiency.',
      features: ['Machine Learning', 'Process Automation', 'Intelligent Document Processing', 'Predictive Analytics'],
      color: 'from-blue-500 to-cyan-500',
      gradient: 'bg-gradient-to-br from-blue-500 to-cyan-500'
    },
    {
      icon: <FiDatabase className="w-12 h-12" />,
      title: 'Data Analytics',
      desc: 'Transform raw data into actionable insights with advanced analytics platforms.',
      features: ['Business Intelligence', 'Data Visualization', 'Real-time Analytics', 'Data Warehousing'],
      color: 'from-purple-500 to-pink-500',
      gradient: 'bg-gradient-to-br from-purple-500 to-pink-500'
    },
    {
      icon: <FiShield className="w-12 h-12" />,
      title: 'Cybersecurity',
      desc: 'Comprehensive security solutions to protect your enterprise assets.',
      features: ['Threat Detection', 'Identity Management', 'Security Analytics', 'Compliance'],
      color: 'from-red-500 to-orange-500',
      gradient: 'bg-gradient-to-br from-red-500 to-orange-500'
    },
    {
      icon: <FiMonitor className="w-12 h-12" />,
      title: 'Digital Experience',
      desc: 'Create exceptional digital experiences across all customer touchpoints.',
      features: ['Content Management', 'Personalization', 'Omnichannel Delivery', 'Analytics'],
      color: 'from-green-500 to-emerald-500',
      gradient: 'bg-gradient-to-br from-green-500 to-emerald-500'
    },
    {
      icon: <FiCloud className="w-12 h-12" />,
      title: 'Cloud Solutions',
      desc: 'Scalable cloud infrastructure and migration services.',
      features: ['Cloud Migration', 'Hybrid Cloud', 'Multi-cloud Management', 'DevOps'],
      color: 'from-indigo-500 to-purple-500',
      gradient: 'bg-gradient-to-br from-indigo-500 to-purple-500'
    },
    {
      icon: <FiCode className="w-12 h-12" />,
      title: 'Application Development',
      desc: 'Custom enterprise applications built with modern technologies.',
      features: ['Custom Development', 'Microservices', 'API Management', 'Legacy Modernization'],
      color: 'from-yellow-500 to-orange-500',
      gradient: 'bg-gradient-to-br from-yellow-500 to-orange-500'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-dark-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="text-primary">Products</span>
            </h1>
            <p className="text-xl text-gray-300">
              Enterprise-grade solutions designed to transform your business operations
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all group"
                >
                  <div className={`w-20 h-20 ${product.gradient} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                    {product.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
                  <p className="text-gray-600 mb-6">{product.desc}</p>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-600">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="text-primary font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                    Learn More <FiTrendingUp />
                  </button>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;