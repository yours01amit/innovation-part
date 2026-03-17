// components/Card.jsx
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const Card = ({ title, description, icon, link, color = 'primary', delay = 0 }) => {
  const colors = {
    primary: 'from-primary to-primary/80',
    blue: 'from-blue-500 to-cyan-500',
    purple: 'from-purple-500 to-pink-500',
    green: 'from-green-500 to-emerald-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5 }}
      className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${colors[color]} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`}></div>
      <div className="relative">
        <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        {link && (
          <Link to={link} className="text-primary font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
            Learn More <FiArrowRight />
          </Link>
        )}
      </div>
    </motion.div>
  );
};

export default Card;