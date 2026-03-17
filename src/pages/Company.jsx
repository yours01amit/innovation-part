// pages/Company.jsx
import { motion } from 'framer-motion';
import { FiUsers, FiGlobe, FiAward, FiTarget } from 'react-icons/fi';
import ScrollReveal from '../components/ScrollReveal';

const Company = () => {
  const stats = [
    { icon: <FiUsers className="w-6 h-6" />, value: '500+', label: 'Employees' },
    { icon: <FiGlobe className="w-6 h-6" />, value: '20+', label: 'Countries' },
    { icon: <FiAward className="w-6 h-6" />, value: '50+', label: 'Awards' },
    { icon: <FiTarget className="w-6 h-6" />, value: '98%', label: 'Client Satisfaction' },
  ];

  const values = [
    {
      title: 'Innovation',
      desc: 'Pushing boundaries to create transformative solutions',
      icon: '💡'
    },
    {
      title: 'Integrity',
      desc: 'Building trust through honest and ethical practices',
      icon: '🤝'
    },
    {
      title: 'Excellence',
      desc: 'Delivering the highest quality in everything we do',
      icon: '⭐'
    },
    {
      title: 'Collaboration',
      desc: 'Working together to achieve extraordinary results',
      icon: '🤲'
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
              About <span className="text-primary">Company</span>
            </h1>
            <p className="text-xl text-gray-300">
              Leading the way in enterprise technology innovation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="text-primary flex justify-center mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold text-dark-bg mb-1">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-gray-600 mb-4">
                  To empower enterprises with innovative technology solutions that drive growth, efficiency, and competitive advantage in the digital age.
                </p>
                <p className="text-lg text-gray-600">
                  We believe in creating technology that makes a difference, solving complex challenges, and building lasting partnerships with our clients.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-lg opacity-90">
                  To be the global leader in enterprise technology solutions, recognized for innovation, reliability, and exceptional client success.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-center mb-12">Our Core Values</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="text-center p-6 rounded-xl bg-light-bg hover:shadow-lg transition-all"
                >
                  <div className="text-4xl mb-3">{value.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;