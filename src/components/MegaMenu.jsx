// components/MegaMenu.jsx
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCpu, FiDatabase, FiShield, FiMonitor, FiArrowRight } from 'react-icons/fi';

const MegaMenu = ({ onClose }) => {
  const products = [
    { icon: <FiCpu className="w-6 h-6" />, name: 'AI & Automation', desc: 'Intelligent automation for enterprise', path: '/products/ai-automation' },
    { icon: <FiDatabase className="w-6 h-6" />, name: 'Data Analytics', desc: 'Transform data into insights', path: '/products/data-analytics' },
    { icon: <FiShield className="w-6 h-6" />, name: 'Cybersecurity', desc: 'Enterprise-grade security', path: '/products/cybersecurity' },
    { icon: <FiMonitor className="w-6 h-6" />, name: 'Digital Experience', desc: 'Modern customer experiences', path: '/products/digital-experience' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2 }}
      className="absolute top-full left-0 w-[600px] bg-white rounded-2xl shadow-2xl p-6 mt-2"
      onMouseLeave={onClose}
    >
      <div className="grid grid-cols-2 gap-4">
        {products.map((product) => (
          <Link
            key={product.name}
            to={product.path}
            className="group p-4 rounded-xl hover:bg-light-bg transition-all"
          >
            <div className="flex items-start space-x-3">
              <div className="text-primary group-hover:scale-110 transition-transform">
                {product.icon}
              </div>
              <div>
                <h3 className="font-semibold text-dark-bg group-hover:text-primary transition">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{product.desc}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <Link to="/products" className="flex items-center justify-between text-primary font-semibold group">
          <span>View All Products</span>
          <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};

export default MegaMenu;