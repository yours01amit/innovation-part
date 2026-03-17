// pages/Insights.jsx
import { motion } from 'framer-motion';
import { FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi';
import ScrollReveal from '../components/ScrollReveal';

const Insights = () => {
  const posts = [
    {
      title: 'The Future of Enterprise AI in 2024',
      excerpt: 'Explore how artificial intelligence is reshaping enterprise operations and decision-making.',
      author: 'Dr. Sarah Chen',
      date: 'Mar 15, 2024',
      category: 'AI & Automation',
      image: '🤖',
      readTime: '5 min read'
    },
    {
      title: 'Cybersecurity Trends to Watch',
      excerpt: 'Stay ahead of threats with these emerging cybersecurity trends and best practices.',
      author: 'Michael Roberts',
      date: 'Mar 12, 2024',
      category: 'Security',
      image: '🔒',
      readTime: '4 min read'
    },
    {
      title: 'Data-Driven Decision Making',
      excerpt: 'How leading enterprises use data analytics to drive business decisions.',
      author: 'Emily Watson',
      date: 'Mar 10, 2024',
      category: 'Analytics',
      image: '📊',
      readTime: '6 min read'
    },
    {
      title: 'Cloud Migration Best Practices',
      excerpt: 'A comprehensive guide to successful cloud migration for enterprises.',
      author: 'David Kim',
      date: 'Mar 8, 2024',
      category: 'Cloud',
      image: '☁️',
      readTime: '7 min read'
    },
    {
      title: 'Digital Transformation Success Factors',
      excerpt: 'Key factors that determine success in digital transformation initiatives.',
      author: 'Lisa Patel',
      date: 'Mar 5, 2024',
      category: 'Transformation',
      image: '🔄',
      readTime: '5 min read'
    },
    {
      title: 'The Rise of Edge Computing',
      excerpt: 'How edge computing is changing the landscape of enterprise IT.',
      author: 'James Wilson',
      date: 'Mar 3, 2024',
      category: 'Infrastructure',
      image: '⚡',
      readTime: '4 min read'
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
              Latest <span className="text-primary">Insights</span>
            </h1>
            <p className="text-xl text-gray-300">
              Thoughts, trends, and insights from our experts
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.article
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all group"
                >
                  <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <span className="text-6xl">{post.image}</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-primary mb-3">
                      <span className="px-3 py-1 bg-primary/10 rounded-full">{post.category}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-2">
                        <FiUser className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FiCalendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{post.readTime}</span>
                      <button className="text-primary font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                        Read More <FiArrowRight />
                      </button>
                    </div>
                  </div>
                </motion.article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Insights;