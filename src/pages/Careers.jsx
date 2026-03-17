// pages/Careers.jsx
import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiBriefcase, FiArrowRight } from 'react-icons/fi';
import ScrollReveal from '../components/ScrollReveal';

const Careers = () => {
  const jobs = [
    {
      title: 'Senior Frontend Developer',
      department: 'Engineering',
      location: 'Remote / USA',
      type: 'Full-time',
      experience: '5+ years',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'AI/ML Engineer',
      department: 'R&D',
      location: 'San Francisco, CA',
      type: 'Full-time',
      experience: '3+ years',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Cybersecurity Analyst',
      department: 'Security',
      location: 'New York, NY',
      type: 'Full-time',
      experience: '4+ years',
      color: 'from-red-500 to-orange-500'
    },
    {
      title: 'Product Manager',
      department: 'Product',
      location: 'Remote / Global',
      type: 'Full-time',
      experience: '6+ years',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      location: 'Austin, TX',
      type: 'Full-time',
      experience: '3+ years',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'Remote / USA',
      type: 'Full-time',
      experience: '4+ years',
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  const benefits = [
    { icon: '💰', title: 'Competitive Salary', desc: 'Top market compensation' },
    { icon: '🏥', title: 'Health Insurance', desc: 'Comprehensive coverage' },
    { icon: '🏠', title: 'Remote Work', desc: 'Flexible work arrangements' },
    { icon: '📚', title: 'Learning Budget', desc: 'Continuous development' },
    { icon: '🌴', title: 'Unlimited PTO', desc: 'Work-life balance' },
    { icon: '💪', title: 'Wellness Program', desc: 'Health & fitness' },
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
              Join Our <span className="text-primary">Team</span>
            </h1>
            <p className="text-xl text-gray-300">
              Build the future of enterprise technology with us
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-center mb-12">Why Join Us?</h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="text-3xl mb-3">{benefit.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-center mb-12">Open Positions</h2>
          </ScrollReveal>
          <div className="space-y-4">
            {jobs.map((job, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ x: 10 }}
                  className={`bg-gradient-to-r ${job.color} p-1 rounded-xl`}
                >
                  <div className="bg-white rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <FiBriefcase /> {job.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiMapPin /> {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiClock /> {job.type}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-600">{job.experience}</span>
                      <button className="flex items-center gap-2 text-primary font-semibold group">
                        Apply <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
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

export default Careers;