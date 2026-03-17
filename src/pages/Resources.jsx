// pages/Resources.jsx
import { motion } from 'framer-motion';
import { FiDownload, FiFileText, FiVideo, FiBookOpen } from 'react-icons/fi';
import ScrollReveal from '../components/ScrollReveal';

const Resources = () => {
  const resources = [
    {
      type: 'Whitepaper',
      icon: <FiFileText className="w-6 h-6" />,
      title: 'Future of Enterprise AI',
      desc: 'Explore how AI is transforming enterprise operations',
      downloads: '2.5k',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      type: 'Case Study',
      icon: <FiBookOpen className="w-6 h-6" />,
      title: 'Global Bank Digital Transformation',
      desc: 'How we helped a global bank modernize operations',
      downloads: '1.8k',
      color: 'from-purple-500 to-pink-500'
    },
    {
      type: 'Webinar',
      icon: <FiVideo className="w-6 h-6" />,
      title: 'Cybersecurity Best Practices',
      desc: 'Expert insights on enterprise security',
      views: '3.2k',
      color: 'from-red-500 to-orange-500'
    },
    {
      type: 'E-book',
      icon: <FiBookOpen className="w-6 h-6" />,
      title: 'Digital Transformation Guide',
      desc: 'Complete guide to digital transformation',
      downloads: '4.1k',
      color: 'from-green-500 to-emerald-500'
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
              Resources & <span className="text-primary">Insights</span>
            </h1>
            <p className="text-xl text-gray-300">
              Stay updated with the latest trends and insights
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all group"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${resource.color} rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                    {resource.icon}
                  </div>
                  <div className="text-sm text-primary font-semibold mb-2">{resource.type}</div>
                  <h3 className="text-lg font-bold mb-2">{resource.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{resource.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{resource.downloads} downloads</span>
                    <FiDownload className="text-primary group-hover:translate-y-1 transition-transform" />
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

export default Resources;